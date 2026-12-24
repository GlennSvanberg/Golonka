export type Portions = 1 | 2

export type Ingredient = {
  id: string
  name: string
  quantity: string | ((portions: Portions) => string)
  note?: string
}

export type IngredientGroup = {
  id: string
  title: string
  items: Ingredient[]
  notes?: string[]
}

export type RecipeStep = {
  id: string
  title: string
  body: string
}

export type RecipeStage = {
  id: 'steg-1' | 'steg-2' | 'steg-3'
  title: string
  duration: string
  steps: RecipeStep[]
}

export const recipeMeta = {
  title: 'Klassisk polsk golonka',
  subtitle: 'Med ben, mörk ölglaze och surkål — utan senap',
  times: [
    { label: 'Kok', value: 'ca 2,5–3 timmar' },
    { label: 'Ugn', value: 'ca 25–30 minuter' },
    { label: 'Total tid', value: 'ca 3–3,5 timmar' },
    { label: 'Temperatur', value: '200 °C' },
  ],
} as const

export const ingredientGroups: IngredientGroup[] = [
  {
    id: 'koket',
    title: 'Till koket',
    items: [
      {
        id: 'flasklagg',
        name: 'Rimmat fläsklägg med ben',
        quantity: (portions) =>
          portions === 1 ? '1 st (ca 1 kg)' : '2 st (ca 1 kg styck)',
      },
      {
        id: 'vatten',
        name: 'Vatten',
        quantity: (portions) =>
          portions === 1
            ? 'ca 1,5–2 liter (så det precis täcker köttet)'
            : 'ca 2,5–3 liter (så det precis täcker köttet)',
      },
      { id: 'morotter', name: 'Morötter', quantity: '2 st' },
      { id: 'palsternacka', name: 'Palsternacka', quantity: '1 st' },
      { id: 'gul-lok', name: 'Gul lök', quantity: '2 st' },
      { id: 'vitlok', name: 'Vitlök', quantity: '3–4 klyftor' },
      { id: 'lagerblad', name: 'Lagerblad', quantity: '3–4 st' },
      { id: 'kryddpeppar', name: 'Kryddpepparkorn', quantity: 'ca 10 st' },
      { id: 'svartpeppar', name: 'Svartpepparkorn', quantity: 'ca 10 st' },
    ],
    notes: ['Inget salt behövs eftersom köttet är rimmat'],
  },
  {
    id: 'olglaze',
    title: 'Till ölglazen',
    items: [
      {
        id: 'morkt-ol',
        name: 'Mörkt öl',
        quantity: '2 dl (porter, stout eller mörk lager)',
      },
      {
        id: 'kokbuljong',
        name: 'Avsilad kokbuljong',
        quantity: '1 dl (tas från grytan)',
      },
      { id: 'honung', name: 'Flytande honung', quantity: '1 msk' },
    ],
    notes: ['Valfritt: 1 riven vitlöksklyfta eller en nypa svartpeppar'],
  },
  {
    id: 'tillbehor',
    title: 'Klassiska tillbehör',
    items: [
      {
        id: 'surkal',
        name: 'Surkål (Kapusta kiszona)',
        quantity: 'ca 400–500 g + 1 msk smör + 0,5–1 dl kokbuljong',
      },
      {
        id: 'potatis',
        name: 'Potatis',
        quantity: 'fast potatis (kokt med smör och dill, eller skivad i ugnen)',
      },
      {
        id: 'bordet',
        name: 'Till bordet',
        quantity: 'riven pepparrot och ogórki (saltgurka)',
      },
    ],
  },
]

export const stages: RecipeStage[] = [
  {
    id: 'steg-1',
    title: 'Steg 1: Koka fläsklägget',
    duration: 'ca 2,5 – 3 timmar',
    steps: [
      {
        id: 's1-1',
        title: 'Skölj och lägg i grytan',
        body: 'Skölj av fläskläggen snabbt under kallt vatten. Lägg dem i en rymlig kastrull och häll på kallt vatten så att det precis täcker köttet.',
      },
      {
        id: 's1-2',
        title: 'Koka upp & skumma',
        body: 'Koka upp på hög värme. Så fort det bildas grått skum på ytan, skeda bort det noggrant så blir buljongen klar och fin.',
      },
      {
        id: 's1-3',
        title: 'Krydda',
        body: 'Skala och dela morötter, palsternacka och lök i riktigt stora, grova bitar. Krossa vitlöksklyftorna lätt med kniven. Lägg ner allt i grytan tillsammans med lagerblad och pepparkorn.',
      },
      {
        id: 's1-4',
        title: 'Sjud på svag värme',
        body: 'Sänk värmen direkt så det bara sjuder försiktigt under lock (inte stormkokar). Låt gå i 2,5–3 timmar tills köttet är så mört att du enkelt kan sticka en gaffel rakt igenom det och det börjar släppa från benet.',
      },
      {
        id: 's1-5',
        title: 'Lyft upp',
        body: 'Ta försiktigt upp fläskläggen och lägg dem i en ugnssäker form. Sila av och spara buljongen (de urkokta grönsakerna kastas).',
      },
    ],
  },
  {
    id: 'steg-2',
    title: 'Steg 2: Griljera i ugnen',
    duration: 'ca 25 – 30 minuter',
    steps: [
      {
        id: 's2-1',
        title: 'Värm ugnen till 200 °C',
        body: '(över- och undervärme, eller varmluft om du kör potatisplåt samtidigt).',
      },
      {
        id: 's2-2',
        title: 'Snitta svålen',
        body: 'Skär ett grunt rutmönster i svålen med en vass kniv (skär igenom fettet, men undvik att skära ända ner i köttet).',
      },
      {
        id: 's2-3',
        title: 'Blanda ölglazen',
        body: 'Rör ihop 2 dl mörkt öl, 1 dl varm kokbuljong och 1 msk honung. Häll hälften över köttet i formen.',
      },
      {
        id: 's2-4',
        title: 'Ugnsbaka & ös',
        body: 'Ställ in formen i mitten av ugnen i 25–30 minuter. Ös köttet med skyn och resten av ölblandningen var 7:e–8:e minut så att svålen får en mörk, glansig och karamelliserad yta.',
      },
      {
        id: 's2-5',
        title: 'Sista finishen (valfritt)',
        body: 'Vill du ha extra knaprig svål kan du slå på grillfunktionen de sista 2–3 minuterna – passa ugnen noga så att honungen inte bränns!',
      },
    ],
  },
  {
    id: 'steg-3',
    title: 'Steg 3: Tillbehör & servering',
    duration: 'medan köttet är i ugnen',
    steps: [
      {
        id: 's3-1',
        title: 'Varm surkål',
        body: 'Lägg surkålen i en kastrull med 1 msk smör och 0,5–1 dl av kokbuljongen. Låt puttra på svag värme i 15–20 minuter medan köttet är i ugnen.',
      },
      {
        id: 's3-2',
        title: 'Servera',
        body: 'Lägg upp de glansiga fläskläggen hela på ett stort fat eller skärbräda. Häll skyn ur ugnsformen i en liten skål och ställ fram bredvid potatis, varm surkål, pepparrot och ogórki. Skär loss möra bitar vid bordet!',
      },
    ],
  },
]

export const ingredientIds = ingredientGroups.flatMap((group) =>
  group.items.map((item) => item.id),
)

export const stepIds = stages.flatMap((stage) =>
  stage.steps.map((step) => step.id),
)

export function quantityFor(item: Ingredient, portions: Portions) {
  return typeof item.quantity === 'function'
    ? item.quantity(portions)
    : item.quantity
}
