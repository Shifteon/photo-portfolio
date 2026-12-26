import "dotenv/config";
import { PutObjectCommand, S3Client } from "@aws-sdk/client-s3";
import { createClient } from "@supabase/supabase-js";
import { eq } from "drizzle-orm";
import { getDb } from "./index";
import { collections, photoCollections, photos, poems } from "./schema";

const DATABASE_URL = process.env.DATABASE_URL ?? "";
const SUPABASE_URL = process.env.SUPABASE_URL ?? "http://127.0.0.1:54321";
const SUPABASE_SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;
const R2_ENDPOINT = process.env.R2_ENDPOINT;
const R2_REGION = process.env.R2_REGION ?? "local";
const R2_FORCE_PATH_STYLE = process.env.R2_FORCE_PATH_STYLE !== "false";
const R2_BUCKET_NAME = process.env.R2_BUCKET_NAME ?? "photo-portfolio-local";
const R2_PUBLIC_URL =
  process.env.R2_PUBLIC_URL ??
  `${SUPABASE_URL}/storage/v1/object/public/${R2_BUCKET_NAME}`;
const R2_ACCESS_KEY_ID = process.env.R2_ACCESS_KEY_ID;
const R2_SECRET_ACCESS_KEY = process.env.R2_SECRET_ACCESS_KEY;

const LOCAL_ADMIN_EMAIL = "admin@local.dev";
const LOCAL_ADMIN_PASSWORD = "password123";

function assertLocalDatabase(url: string) {
  if (!url) {
    throw new Error("Missing DATABASE_URL environment variable.");
  }
  const isLocal = url.includes("127.0.0.1") || url.includes("localhost");
  if (!isLocal) {
    throw new Error(
      `Refusing to seed non-local database URL: ${url}. Seed script is strictly for local development.`,
    );
  }
}

function makePlaceholderSvg(
  width: number,
  height: number,
  label: string,
  colorA: string,
  colorB: string,
): Buffer {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
  <defs>
    <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${colorA}" />
      <stop offset="100%" stop-color="${colorB}" />
    </linearGradient>
  </defs>
  <rect width="100%" height="100%" fill="url(#g)" />
  <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="rgba(255,255,255,0.9)" font-family="system-ui, sans-serif" font-size="${Math.round(Math.min(width, height) * 0.06)}">${label}</text>
</svg>`;
  return Buffer.from(svg, "utf8");
}

const SAMPLE_PHOTOS = [
  {
    key: "seed-misty-pines",
    title: "Misty Pines",
    width: 1600,
    height: 1067,
    colorA: "#2c5364",
    colorB: "#0f2027",
  },
  {
    key: "seed-rainy-street",
    title: "Rainy Street at Dusk",
    width: 1067,
    height: 1600,
    colorA: "#4b6cb7",
    colorB: "#182848",
  },
  {
    key: "seed-golden-coast",
    title: "Golden Coast",
    width: 1600,
    height: 1067,
    colorA: "#f2994a",
    colorB: "#eb5757",
  },
  {
    key: "seed-quiet-bridge",
    title: "Quiet Bridge",
    width: 1600,
    height: 1200,
    colorA: "#5f72bd",
    colorB: "#9b23ea",
  },
  {
    key: "seed-cedar-trail",
    title: "Cedar Trail",
    width: 1200,
    height: 1500,
    colorA: "#134e5e",
    colorB: "#71b280",
  },
  {
    key: "seed-late-tram",
    title: "Late Tram",
    width: 1600,
    height: 1067,
    colorA: "#373b44",
    colorB: "#4286f4",
  },
];

async function ensureLocalBucketAndUpload() {
  if (
    !SUPABASE_SERVICE_ROLE_KEY ||
    !R2_ACCESS_KEY_ID ||
    !R2_SECRET_ACCESS_KEY
  ) {
    console.warn(
      "Skipping local storage upload (missing SUPABASE_SERVICE_ROLE_KEY or S3 credentials).",
    );
    return;
  }

  const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, {
    auth: { autoRefreshToken: false, persistSession: false },
  });

  const { data: buckets } = await supabase.storage.listBuckets();
  const bucketExists = buckets?.some((b) => b.name === R2_BUCKET_NAME);
  if (!bucketExists) {
    const { error } = await supabase.storage.createBucket(R2_BUCKET_NAME, {
      public: true,
    });
    if (error) {
      throw new Error(
        `Failed to create bucket "${R2_BUCKET_NAME}": ${error.message}`,
      );
    }
    console.log(`Created public bucket: ${R2_BUCKET_NAME}`);
  }

  const s3 = new S3Client({
    region: R2_REGION,
    endpoint: R2_ENDPOINT ?? `${SUPABASE_URL}/storage/v1/s3`,
    forcePathStyle: R2_FORCE_PATH_STYLE,
    credentials: {
      accessKeyId: R2_ACCESS_KEY_ID,
      secretAccessKey: R2_SECRET_ACCESS_KEY,
    },
  });

  for (const photo of SAMPLE_PHOTOS) {
    const fullBuffer = makePlaceholderSvg(
      photo.width,
      photo.height,
      photo.title,
      photo.colorA,
      photo.colorB,
    );
    const thumbHeight = Math.round((400 * photo.height) / photo.width);
    const thumbBuffer = makePlaceholderSvg(
      400,
      thumbHeight,
      photo.title,
      photo.colorA,
      photo.colorB,
    );

    await s3.send(
      new PutObjectCommand({
        Bucket: R2_BUCKET_NAME,
        Key: `${photo.key}.svg`,
        Body: fullBuffer,
        ContentType: "image/svg+xml",
      }),
    );
    await s3.send(
      new PutObjectCommand({
        Bucket: R2_BUCKET_NAME,
        Key: `${photo.key}-thumb.svg`,
        Body: thumbBuffer,
        ContentType: "image/svg+xml",
      }),
    );
  }
  console.log(
    `Uploaded ${SAMPLE_PHOTOS.length} sample image pairs to ${R2_BUCKET_NAME}.`,
  );
}

async function ensureLocalAdminUser() {
  if (!SUPABASE_SERVICE_ROLE_KEY) {
    console.warn(
      "Skipping local admin user seed (missing SUPABASE_SERVICE_ROLE_KEY).",
    );
    return;
  }

  const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, {
    auth: { autoRefreshToken: false, persistSession: false },
  });

  const { data: list } = await supabase.auth.admin.listUsers();
  const exists = list?.users.some((u) => u.email === LOCAL_ADMIN_EMAIL);
  if (exists) {
    console.log(`Local admin user already exists: ${LOCAL_ADMIN_EMAIL}`);
    return;
  }

  const { error } = await supabase.auth.admin.createUser({
    email: LOCAL_ADMIN_EMAIL,
    password: LOCAL_ADMIN_PASSWORD,
    email_confirm: true,
  });

  if (error) {
    throw new Error(`Failed to create local admin user: ${error.message}`);
  }
  console.log(
    `Created local admin user: ${LOCAL_ADMIN_EMAIL} / ${LOCAL_ADMIN_PASSWORD}`,
  );
}

async function seed() {
  assertLocalDatabase(DATABASE_URL);
  await ensureLocalBucketAndUpload();
  await ensureLocalAdminUser();

  const db = getDb();

  // Seed photos idempotently by title
  const photoIdByKey = new Map<string, number>();
  for (const sample of SAMPLE_PHOTOS) {
    const existing = await db
      .select()
      .from(photos)
      .where(eq(photos.title, sample.title));

    if (existing.length > 0) {
      photoIdByKey.set(sample.key, existing[0].id);
      continue;
    }

    const [inserted] = await db
      .insert(photos)
      .values({
        title: sample.title,
        storagePath: `${R2_PUBLIC_URL}/${sample.key}.svg`,
        thumbnailPath: `${R2_PUBLIC_URL}/${sample.key}-thumb.svg`,
        width: sample.width,
        height: sample.height,
        aspectRatio: Number((sample.width / sample.height).toFixed(4)),
      })
      .returning();

    photoIdByKey.set(sample.key, inserted.id);
  }
  console.log(`Ensured ${photoIdByKey.size} photos.`);

  // Seed collections idempotently
  const seedCollections = [
    {
      slug: "home",
      name: "home",
      coverPhotoId: photoIdByKey.get("seed-misty-pines") ?? null,
      order: 1,
      photoKeys: [
        "seed-misty-pines",
        "seed-golden-coast",
        "seed-cedar-trail",
        "seed-rainy-street",
        "seed-quiet-bridge",
        "seed-late-tram",
      ],
    },
    {
      slug: "pacific-northwest",
      name: "Pacific Northwest",
      coverPhotoId: photoIdByKey.get("seed-misty-pines") ?? null,
      order: 2,
      photoKeys: ["seed-misty-pines", "seed-golden-coast", "seed-cedar-trail"],
    },
    {
      slug: "quiet-streets",
      name: "Quiet Streets",
      coverPhotoId: photoIdByKey.get("seed-rainy-street") ?? null,
      order: 2,
      photoKeys: ["seed-rainy-street", "seed-quiet-bridge", "seed-late-tram"],
    },
  ];

  for (const col of seedCollections) {
    await db
      .insert(collections)
      .values({
        slug: col.slug,
        name: col.name,
        coverPhotoId: col.coverPhotoId,
        order: col.order,
      })
      .onConflictDoNothing({ target: collections.slug });

    for (let i = 0; i < col.photoKeys.length; i++) {
      const photoId = photoIdByKey.get(col.photoKeys[i]);
      if (!photoId) continue;
      await db
        .insert(photoCollections)
        .values({
          collectionSlug: col.slug,
          photoId,
          photoOrder: i + 1,
        })
        .onConflictDoNothing();
    }
  }
  console.log(`Ensured ${seedCollections.length} collections.`);

  // Seed poems idempotently by slug
  const seedPoems = [
    {
      title: "Fog Over Cedar Ridge",
      slug: "fog-over-cedar-ridge",
      date: "2026-08-10",
      photoId: photoIdByKey.get("seed-misty-pines") ?? null,
      content: `The pines keep quiet counsel
  beneath a woolen sky,
while silver ribbons gather
  where yesterday went by.

No hurry in the hollow,
  no promise in the gray—
just needles holding droplets
  until the wind gives way.`,
    },
    {
      title: "Last Tram Home",
      slug: "last-tram-home",
      date: "2026-09-02",
      photoId: photoIdByKey.get("seed-late-tram") ?? null,
      content: `Amber windows slide across the rain,
a brief cathedral humming down the lane.

Inside, two strangers read the dark outside,
counting the blurred red lanterns as they glide.`,
    },
    {
      title: "Salt Air",
      slug: "salt-air",
      date: "2026-10-14",
      photoId: null,
      content: `We leave our shoes above the tide line
and pretend the afternoon
belongs only to gulls and cedar drift.`,
    },
  ];

  for (const poem of seedPoems) {
    await db
      .insert(poems)
      .values(poem)
      .onConflictDoNothing({ target: poems.slug });
  }
  console.log(`Ensured ${seedPoems.length} poems.`);
  console.log("Seed complete!");
}

seed()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("Seed failed:", error);
    process.exit(1);
  });
