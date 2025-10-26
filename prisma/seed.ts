import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('Iniciando nuevo seed de la base de datos...');

  // Crear tipos de cartas (nuevos)
  const types = await Promise.all([
    prisma.cardType.create({ data: { name: 'Luz' } }),
    prisma.cardType.create({ data: { name: 'Oscuridad' } }),
    prisma.cardType.create({ data: { name: 'Naturaleza' } }),
    prisma.cardType.create({ data: { name: 'Metal' } }),
    prisma.cardType.create({ data: { name: 'Veneno' } }),
    prisma.cardType.create({ data: { name: 'Sombra' } }),
  ]);

  // Crear ciudades (nuevas)
  const cities = await Promise.all([
    prisma.city.create({ data: { name: 'Neo Tokyo' } }),
    prisma.city.create({ data: { name: 'Atlantis' } }),
    prisma.city.create({ data: { name: 'Eldoria' } }),
    prisma.city.create({ data: { name: 'Vulkaris' } }),
    prisma.city.create({ data: { name: 'Zafiria' } }),
    prisma.city.create({ data: { name: 'Nova Lux' } }),
    prisma.city.create({ data: { name: 'Drakonia' } }),
    prisma.city.create({ data: { name: 'Miralis' } }),
    prisma.city.create({ data: { name: 'Obsidia' } }),
    prisma.city.create({ data: { name: 'Cryon' } }),
  ]);

  // Crear rarezas (sin cambios, pero más temáticas)
  const rarities = await Promise.all([
    prisma.rarity.create({ data: { name: 'Común' } }),
    prisma.rarity.create({ data: { name: 'Rara' } }),
    prisma.rarity.create({ data: { name: 'Élite' } }),
    prisma.rarity.create({ data: { name: 'Legendaria' } }),
    prisma.rarity.create({ data: { name: 'Mítica' } }),
  ]);

  // Crear cartas (completamente nuevas)
  const cards = [
    {
      name: 'Serafín Radiante',
      powerLevel: 96,
      imageUrl: 'https://picsum.photos/seed/seraph/300/400',
      typeId: types[0].id, // Luz
      cityId: cities[5].id, // Nova Lux
      rarityId: rarities[4].id, // Mítica
    },
    {
      name: 'Guardián Solar',
      powerLevel: 88,
      imageUrl: 'https://picsum.photos/seed/guardian_sun/300/400',
      typeId: types[0].id, // Luz
      cityId: cities[0].id, // Neo Tokyo
      rarityId: rarities[3].id, // Legendaria
    },
    {
      name: 'Señor del Abismo',
      powerLevel: 99,
      imageUrl: 'https://picsum.photos/seed/abyss/300/400',
      typeId: types[1].id, // Oscuridad
      cityId: cities[8].id, // Obsidia
      rarityId: rarities[4].id, // Mítica
    },
    {
      name: 'Sombramante',
      powerLevel: 73,
      imageUrl: 'https://picsum.photos/seed/shadowmage/300/400',
      typeId: types[1].id, // Oscuridad
      cityId: cities[7].id, // Miralis
      rarityId: rarities[2].id, // Élite
    },
    {
      name: 'Guardabosques Esmeralda',
      powerLevel: 79,
      imageUrl: 'https://picsum.photos/seed/forest_guard/300/400',
      typeId: types[2].id, // Naturaleza
      cityId: cities[2].id, // Eldoria
      rarityId: rarities[2].id, // Élite
    },
    {
      name: 'Titán Raíz Eterna',
      powerLevel: 91,
      imageUrl: 'https://picsum.photos/seed/treant/300/400',
      typeId: types[2].id, // Naturaleza
      cityId: cities[4].id, // Zafiria
      rarityId: rarities[3].id, // Legendaria
    },
    {
      name: 'Coloso de Hierro',
      powerLevel: 85,
      imageUrl: 'https://picsum.photos/seed/iron_giant/300/400',
      typeId: types[3].id, // Metal
      cityId: cities[3].id, // Vulkaris
      rarityId: rarities[3].id, // Legendaria
    },
    {
      name: 'Caballero Cromo',
      powerLevel: 70,
      imageUrl: 'https://picsum.photos/seed/chrome_knight/300/400',
      typeId: types[3].id, // Metal
      cityId: cities[9].id, // Cryon
      rarityId: rarities[1].id, // Rara
    },
    {
      name: 'Aliento Tóxico',
      powerLevel: 82,
      imageUrl: 'https://picsum.photos/seed/poison_breath/300/400',
      typeId: types[4].id, // Veneno
      cityId: cities[1].id, // Atlantis
      rarityId: rarities[2].id, // Élite
    },
    {
      name: 'Reina de los Venenos',
      powerLevel: 95,
      imageUrl: 'https://picsum.photos/seed/poison_queen/300/400',
      typeId: types[4].id, // Veneno
      cityId: cities[7].id, // Miralis
      rarityId: rarities[4].id, // Mítica
    },
    {
      name: 'Acechador Sombrío',
      powerLevel: 77,
      imageUrl: 'https://picsum.photos/seed/stalker/300/400',
      typeId: types[5].id, // Sombra
      cityId: cities[8].id, // Obsidia
      rarityId: rarities[2].id, // Élite
    },
    {
      name: 'Ecos del Vacío',
      powerLevel: 92,
      imageUrl: 'https://picsum.photos/seed/void_echo/300/400',
      typeId: types[5].id, // Sombra
      cityId: cities[9].id, // Cryon
      rarityId: rarities[3].id, // Legendaria
    },
    {
      name: 'Luz del Alba',
      powerLevel: 60,
      imageUrl: 'https://picsum.photos/seed/dawnlight/300/400',
      typeId: types[0].id, // Luz
      cityId: cities[6].id, // Drakonia
      rarityId: rarities[1].id, // Rara
    },
    {
      name: 'Flor del Destino',
      powerLevel: 50,
      imageUrl: 'https://picsum.photos/seed/flower/300/400',
      typeId: types[2].id, // Naturaleza
      cityId: cities[2].id, // Eldoria
      rarityId: rarities[0].id, // Común
    },
    {
      name: 'Guerrero Metálico',
      powerLevel: 66,
      imageUrl: 'https://picsum.photos/seed/metalwarrior/300/400',
      typeId: types[3].id, // Metal
      cityId: cities[3].id, // Vulkaris
      rarityId: rarities[1].id, // Rara
    },
    {
      name: 'Sombra Silente',
      powerLevel: 58,
      imageUrl: 'https://picsum.photos/seed/silentshadow/300/400',
      typeId: types[5].id, // Sombra
      cityId: cities[9].id, // Cryon
      rarityId: rarities[0].id, // Común
    },
    {
      name: 'Tótem Venenoso',
      powerLevel: 74,
      imageUrl: 'https://picsum.photos/seed/venomtotem/300/400',
      typeId: types[4].id, // Veneno
      cityId: cities[4].id, // Zafiria
      rarityId: rarities[2].id, // Élite
    },
    {
      name: 'Centinela de Luz',
      powerLevel: 90,
      imageUrl: 'https://picsum.photos/seed/sentinel_light/300/400',
      typeId: types[0].id, // Luz
      cityId: cities[5].id, // Nova Lux
      rarityId: rarities[3].id, // Legendaria
    },
    {
      name: 'Príncipe del Ocaso',
      powerLevel: 97,
      imageUrl: 'https://picsum.photos/seed/twilight_prince/300/400',
      typeId: types[1].id, // Oscuridad
      cityId: cities[6].id, // Drakonia
      rarityId: rarities[4].id, // Mítica
    },
    {
      name: 'Bestia Corrupta',
      powerLevel: 83,
      imageUrl: 'https://picsum.photos/seed/beast/300/400',
      typeId: types[5].id, // Sombra
      cityId: cities[8].id, // Obsidia
      rarityId: rarities[2].id, // Élite
    },
  ];

  for (const card of cards) {
    await prisma.card.create({ data: card });
  }

  console.log('Seed completado exitosamente!');
  console.log(`- ${types.length} tipos de cartas creados`);
  console.log(`- ${cities.length} ciudades creadas`);
  console.log(`- ${rarities.length} rarezas creadas`);
  console.log(`- ${cards.length} cartas creadas`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
