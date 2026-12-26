"use client";

import type { ComponentProps } from "react";
import DialogueBoxBase from "@/components/dialogue/DialogueBox";
import LessonTableBase from "@/components/table/LessonTable";

/**
 * As páginas de aula agora são Server Components (para ter metadata).
 * Estes wrappers garantem que o DialogueBox e o LessonTable continuem funcionando como
 * Client Components, mesmo que eles usem animações ou hooks.
 */
export function DialogueBox(props: ComponentProps<typeof DialogueBoxBase>) {
    return <DialogueBoxBase {...props} />;
}

export function LessonTable(props: ComponentProps<typeof LessonTableBase>) {
    return <LessonTableBase {...props} />;
}