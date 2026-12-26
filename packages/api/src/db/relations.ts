import { defineRelations } from "drizzle-orm";
import * as schema from "./schema";

export const relations = defineRelations(schema, (r) => ({
	collections: {
		photo: r.one.photos({
			from: r.collections.coverPhotoId,
			to: r.photos.id,
			alias: "collections_coverPhotoId_photos_id"
		}),
		photos: r.many.photos({
			from: r.collections.slug.through(r.photoCollections.collectionSlug),
			to: r.photos.id.through(r.photoCollections.photoId),
			alias: "collections_slug_photos_id_via_photoCollections"
		}),
		photoCollections: r.many.photoCollections(),
	},
	photos: {
		collectionsCoverPhotoId: r.many.collections({
			alias: "collections_coverPhotoId_photos_id"
		}),
		collectionsViaPhotoCollections: r.many.collections({
			alias: "collections_slug_photos_id_via_photoCollections"
		}),
		photoCollections: r.many.photoCollections(),
		poems: r.many.poems(),
	},
	photoCollections: {
		collection: r.one.collections({
			from: r.photoCollections.collectionSlug,
			to: r.collections.slug
		}),
		photo: r.one.photos({
			from: r.photoCollections.photoId,
			to: r.photos.id
		}),
	},
	poems: {
		photo: r.one.photos({
			from: r.poems.photoId,
			to: r.photos.id
		}),
	},
}))
