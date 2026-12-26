"use client";

import { deletePoemAction } from "@/app/actions/poemActions";
import { Button, Group, Modal } from "@mantine/core";
import { notifications } from "@mantine/notifications";
import { useDisclosure } from "@mantine/hooks";
import { Poem } from "@portfolio/types";
import { useRouter } from "next/navigation";
import { useState } from "react";

interface DeletePoemButtonProps {
  poem: Poem;
}

export default function DeletePoemButton({ poem }: DeletePoemButtonProps) {
  const [opened, { open, close }] = useDisclosure(false);
  const [deleting, setDeleting] = useState(false);
  const router = useRouter();

  const deletePoem = async () => {
    setDeleting(true);
    const deleteResult = await deletePoemAction(poem.id);
    if (!deleteResult.success) {
      notifications.show({
        title: "Failed!",
        message: "Failed to delete poem!",
        color: 'red',
      });
      setDeleting(false);
      return;
    }

    router.push("/poems");
  };

  return (
    <>
      <Modal
        opened={opened}
        onClose={close}
        title="Are you sure?"
        size="md"
        centered
      >
        <Group>
          <Button onClick={close}>Cancel</Button>
          <Button color="red" loading={deleting} onClick={deletePoem}>
            Delete
          </Button>
        </Group>
      </Modal>
      <Button color="red" loading={deleting} onClick={open}>
        Delete
      </Button>
    </>
  );
}
