import type { CardInfo } from "@/mercuryStore/types/cardInfo.interface";
import { CardInfoIcons } from "../Icons/CardInfoIcons";

export const CardInfoData: CardInfo[] = [
    {
        title: 'Diseño con Intención',
        icon: CardInfoIcons['eyeIcon'],
        description: 'Cada producto nace de una experiencia real. Pensado para lo que tu piel vive todos los días'
    },
    {
        title: 'Hecho para tu ritmo',
        icon: CardInfoIcons['heartIcon'],
        description: 'Sabemos que no tienes tiempo para complicarte. Por eso creamos fórmulas efectivas, simples y que sí funcionan'
    },
    {
        title: 'Más que una marca',
        icon: CardInfoIcons['userIcon'],
        description: 'Es una comunidad que cuida su piel y su confianza. Porque verte bien también es sentirte en control'
    }
]