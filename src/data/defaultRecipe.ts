import type { RecipeData } from '@/types/recipe';

export const RECIPE_STORAGE_KEY = 'chef_marcelo_cheesecake_recipe_v1';
export const CHECKS_STORAGE_KEY = 'chef_marcelo_cheesecake_checks_v1';
export const COMPLETED_STEPS_STORAGE_KEY = 'chef_marcelo_cheesecake_steps_v1';

export const DEFAULT_RECIPE: RecipeData = {
  eyebrow: 'Confeitaria Afetiva • Caderno do Chef Marcelo',
  title: 'Cheesecake Cremoso com Calda de Morango',
  description:
    'Uma sobremesa elegante, equilibrada e inesquecível: base amanteigada de biscoito assada até dourar, recheio de cream cheese ultra-aveludado estabilizado com gelatina (sem rachaduras!) e uma calda brilhante de morangos frescos reduzida lentamente com limão.',
  welcomeBubble:
    'Bora fazer esse cheesecake juntos! Separei todos os segredinhos pra base ficar crocante, o creme super aveludado e a calda no ponto perfeito!',
  totalTime: '4h 45min (45min preparo + 4h geladeira)',
  yieldText: '8 a 10 fatias (forma 20–22 cm)',
  difficulty: 'Fácil / Média',
  ingredientGroups: [
    {
      id: 'group-base',
      title: 'Base Assada',
      helperNote: 'Use uma forma redonda de fundo removível (20 a 22 cm) para desenformar com perfeição.',
      items: [
        {
          id: 'base-1',
          quantity: '200g',
          item: 'de biscoito maisena ou Maria triturado até virar farofa fina',
        },
        {
          id: 'base-2',
          quantity: '100g',
          item: 'de manteiga sem sal derretida (cerca de 5 colheres de sopa)',
        },
        {
          id: 'base-3',
          quantity: '1 colher (sopa)',
          item: 'de açúcar refinado (ajuda a dourar e dar crocância)',
        },
        {
          id: 'base-4',
          quantity: '1 pitada',
          item: 'de sal fino para realçar o sabor amanteigado',
        },
      ],
    },
    {
      id: 'group-filling',
      title: 'Recheio Cremoso com Gelatina',
      helperNote:
        'Hidrate a gelatina na água fria e dissolva em intervalos de 15 a 30 segundos, sem deixar ferver.',
      items: [
        {
          id: 'fill-1',
          quantity: '600g',
          item: 'de cream cheese em temperatura ambiente (macio para não empelotar)',
        },
        {
          id: 'fill-2',
          quantity: '395g',
          item: 'de leite condensado (1 lata ou caixinha)',
        },
        {
          id: 'fill-3',
          quantity: '200g',
          item: 'de creme de leite fresco batido em ponto de chantilly mole (ou creme de leite sem soro bem gelado)',
        },
        {
          id: 'fill-4',
          quantity: '1 colher (chá)',
          item: 'de extrato ou pasta de baunilha',
        },
        {
          id: 'fill-5',
          quantity: '1 colher (sopa)',
          item: 'de suco de limão coado (equilibra a doçura)',
        },
        {
          id: 'fill-6',
          quantity: '12g',
          item: 'de gelatina em pó incolor e sem sabor (1 envelope)',
        },
        {
          id: 'fill-7',
          quantity: '5 colheres (sopa)',
          item: 'de água fria filtrada (60 ml) para hidratar a gelatina — dissolver no micro-ondas em intervalos de 15 a 30 segundos, mexendo a cada pausa, sem ferver',
        },
      ],
    },
    {
      id: 'group-topping',
      title: 'Calda de Morango',
      helperNote: 'O cozimento lento em fogo baixo preserva a cor rubi e deixa os morangos macios e brilhantes.',
      items: [
        {
          id: 'top-1',
          quantity: '400g',
          item: 'de morangos frescos lavados, sem cabinho e cortados ao meio ou em quartos',
        },
        {
          id: 'top-2',
          quantity: '120g (2/3 de xícara)',
          item: 'de açúcar refinado ou cristal',
        },
        {
          id: 'top-3',
          quantity: 'Suco de 1/2',
          item: 'limão grande espremido na hora e coado',
        },
      ],
    },
  ],
  steps: [
    {
      id: 'step-1',
      title: 'Base Assada Dourada',
      stageTag: 'Forno & Base',
      duration: '15 min (5 min preparo + 10 min forno)',
      iconType: 'heat',
      description:
        'Triture os biscoitos no processador ou liquidificador até formar uma farofa fina. Misture com a manteiga derretida, o açúcar e a pitada de sal até ficar com textura de areia úmida. Pressione firmemente no fundo (e levemente nas laterais, se desejar) de uma forma de fundo removível de 20 a 22 cm. Leve ao forno preaquecido a 180 °C por 10 minutos até dourar levemente e deixe esfriar por completo.',
    },
    {
      id: 'step-2',
      title: 'Hidratação e Dissolução da Gelatina',
      stageTag: 'Gelatina sem Ferver',
      duration: '5 min (intervalos de 15–30s)',
      iconType: 'prep',
      description:
        'Em uma tigelinha, polvilhe os 12g de gelatina em pó sobre as 5 colheres (sopa) de água fria e aguarde 3 a 5 minutos até absorver toda a água. Leve ao micro-ondas em intervalos de 15 a 30 segundos, mexendo bem a cada pausa, apenas até ficar completamente líquida e translúcida — sem deixar ferver (a fervura faz a gelatina perder força). Deixe amornar por 1 minuto.',
    },
    {
      id: 'step-3',
      title: 'Preparo do Recheio Cremoso',
      stageTag: 'Preparo do Creme',
      duration: '10 min',
      iconType: 'prep',
      description:
        'Na batedeira ou com fouet, bata o cream cheese em temperatura ambiente com o leite condensado, a baunilha e o suco de limão até obter um creme liso e acetinado. Para evitar choques térmicos, misture 2 colheres (sopa) desse creme na gelatina morninha (temperagem) e só então incorpore-a ao restante do recheio. Por fim, envolva delicadamente o creme de leite em ponto de chantilly mole com uma espátula, garantindo textura aerada de mousse.',
    },
    {
      id: 'step-4',
      title: 'Tempo de Geladeira para Firmar',
      stageTag: 'Refrigeração',
      duration: '4 a 6 horas na geladeira',
      iconType: 'chill',
      description:
        'Despeje o recheio cremoso sobre a base assada já fria, nivele a superfície com uma espátula e dê leves batidinhas na bancada para eliminar bolhas de ar. Cubra com plástico-filme sem encostar no creme e leve à geladeira por no mínimo 4 a 6 horas (ou de um dia para o outro) até firmar completamente no centro.',
    },
    {
      id: 'step-5',
      title: 'Cozimento da Calda de Morango',
      stageTag: 'Cozimento Lento',
      duration: '15–18 min em fogo baixo',
      iconType: 'heat',
      description:
        'Em uma panela de fundo grosso, junte os 400g de morangos frescos, os 120g (2/3 de xícara) de açúcar e o suco de 1/2 limão grande. Leve ao fogo baixo e cozinhe por 15 a 18 minutos, mexendo ocasionalmente e sem amassar demais as frutas, até formar uma calda brilhante e encorpada com pedacinhos macios de morango. Transfira para uma tigela e deixe esfriar totalmente antes de levar à geladeira.',
    },
    {
      id: 'step-6',
      title: 'Desenformar e Servir',
      stageTag: 'Finalização',
      duration: '5 min',
      iconType: 'serve',
      description:
        'Passe uma faca fina levemente aquecida ao redor da lateral da forma para soltar com suavidade e abra o aro removível. Transfira o cheesecake para um prato bonito de servir, espalhe a calda de morango completamente fria por cima formando uma cobertura generosa e sirva bem gelado!',
    },
  ],
  tipsSectionTitle: 'Dicas do Tio Marcelo',
  tipsSubtitle:
    'Os truques de bancada pra seu cheesecake sair digno de vitrine logo na primeira tentativa!',
  tips: [
    {
      id: 'tip-1',
      title: 'Cream cheese fora da geladeira',
      content:
        'Retire o cream cheese da geladeira 40 minutos antes de começar. Quando ele está em temperatura ambiente, o creme mistura em segundos e fica zero empelotado!',
    },
    {
      id: 'tip-2',
      title: 'O truque da temperagem da gelatina',
      content:
        'Nunca jogue a gelatina quente direto no creme frio, pois ela pode formar fios elásticos. Misture 2 colheradas do recheio na tigelinha da gelatina antes de juntar tudo.',
    },
    {
      id: 'tip-3',
      title: 'Calda 100% fria antes de cobrir',
      content:
        'Mesmo morna, a calda pode derreter a superfície aerada do cheesecake. Espere esfriar completamente (e dê uma geladinha) para manter o brilho e o contraste perfeitos.',
    },
    {
      id: 'tip-4',
      title: 'Corte de confeitaria nas fatias',
      content:
        'Para fatiar como em patisserie, mergulhe uma faca longa em água quente e seque com um pano limpo entre cada corte. As camadas vão sair impecáveis!',
    },
  ],
};
