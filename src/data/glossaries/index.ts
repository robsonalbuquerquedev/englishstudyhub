import type { GlossaryEntry } from "@/type/glossaryType";
import { introducingYourself } from "./basic/introducing-yourself";
import { startingConversations } from "./basic/starting-conversations";
import { askingForDirections } from "./basic/asking-for-directions";
import { gettingAroundTheCity } from "./basic/getting-around-the-city";
import { talkingAboutYourFamily } from "./basic/talking-about-your-family";
import { dailyLifeAtHome } from "./basic/daily-life-at-home";
import { dailyRoutineOutsideHome } from "./basic/daily-routine-outside-home";
import { foodAndGroceries } from "./basic/food-and-groceries";
import { clothesAndShopping } from "./basic/clothes-and-shopping";
import { eatingOutAndOrderingFood } from "./basic/eating-out-and-ordering-food";
import { talkingAboutHealthAndFeelings } from "./basic/talking-about-health-and-feelings";

/**
 * Registro único de glossários.
 * Para cada aula migrada: crie o arquivo de dados e adicione-o a esta lista.
 * A ordem aqui é a ordem em que aparecem dentro de cada módulo no hub.
 */
export const glossaries: GlossaryEntry[] = [
    introducingYourself,
    startingConversations,
    askingForDirections,
    gettingAroundTheCity,
    talkingAboutYourFamily,
    dailyLifeAtHome,
    dailyRoutineOutsideHome,
    foodAndGroceries,
    clothesAndShopping,
    eatingOutAndOrderingFood,
    talkingAboutHealthAndFeelings,
    // TODO: adicionar os glossários das demais aulas
];

/** Falha de propósito no build se o id não existir, em vez de publicar uma aula sem glossário. */
export function getGlossary(id: string): GlossaryEntry {
    const entry = glossaries.find((g) => g.id === id);
    if (!entry) {
        throw new Error(
            `Glossário "${id}" não encontrado. Registre-o em src/data/glossaries/index.ts.`
        );
    }
    return entry;
}