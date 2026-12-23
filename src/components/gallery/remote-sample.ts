import type { Character } from "./catalog";

const kinds = ["portrait", "artwork", "avatar"] as const;

// Preview data only. The OSS manifest schema is still open.
// Artwork from https://endfield.gryphline.com/en-us/operator stays on its original CDN.
const media =
  "https://web-static.hg-cdn.com/endfield/official-v4/_next/static/media/";
const rows = [
  [
    "Perlica",
    "佩丽卡",
    "prelica.d0bbdb53.png",
    "perlica.6710bc97.png",
    "perlica.871dcf57.png",
  ],
  [
    "Laevatain",
    "莱万汀",
    "laevatain.edd103d4.png",
    "laevatain.d0ca2837.png",
    "laevatain.20075757.png",
  ],
  [
    "Wulfgard",
    "狼卫",
    "wulfgard.609a252f.png",
    "wulfgard.53a6686b.png",
    "wulfgard.b9d580b2.png",
  ],
  [
    "Yvonne",
    "伊冯",
    "yvonne.9695c304.png",
    "yvonne.a74396e6.png",
    "yvonne.c93412e1.png",
  ],
  [
    "Gilberta",
    "洁尔佩塔",
    "gilberta.724f3503.png",
    "gilberta.92aa17d4.png",
    "gilberta.07ff3560.png",
  ],
  [
    "Chen Qianyu",
    "陈千语",
    "chen.b0afd1ba.png",
    "chen.2a091fd4.png",
    "chen.5c7b5e46.png",
  ],
  [
    "Last Rite",
    "别礼",
    "lastrite.3860f541.png",
    "lastrite.4a02d8bb.png",
    "lastrite.8560c002.png",
  ],
  [
    "Ember",
    "余烬",
    "ember.6391acf9.png",
    "ember.9364370e.png",
    "ember.235ca9f1.png",
  ],
  [
    "Lifeng",
    "黎风",
    "lifeng.ef41bc3a.png",
    "lifeng.7253579c.png",
    "lifeng.41ae5d06.png",
  ],
  [
    "Ardelia",
    "艾尔黛拉",
    "ardelia.565c75af.png",
    "ardelia.36d836c7.png",
    "ardelia.b46cd31c.png",
  ],
  [
    "Snowshine",
    "昼雪",
    "snowshine.bb2c0bdc.png",
    "snowshine.1f6d3a0e.png",
    "snowshine.844ed0a4.png",
  ],
  [
    "Arclight",
    "弧光",
    "arclight.e31580d7.png",
    "arclight.e46ed671.png",
    "arclight.0b402b3e.png",
  ],
  [
    "Avywenna",
    "艾维文娜",
    "avywenna.2a592659.png",
    "avywenna.3346feee.png",
    "avywenna.36c72367.png",
  ],
  [
    "Pogranichnik",
    "骏卫",
    "pogranichnik.80f2ddbb.png",
    "pogranichnik.6983f122.png",
    "pogranichnik.73f7bcf6.png",
  ],
  [
    "Xaihi",
    "赛希",
    "xaihi.9ba3eb36.png",
    "xaihi.43d608d9.png",
    "xaihi.9c949014.png",
  ],
  [
    "Akekuri",
    "秋栗",
    "akekuri.3603d013.png",
    "akekuri.751608ae.png",
    "akekuri.3df4a3dc.png",
  ],
  [
    "Fluorite",
    "萤石",
    "fluorite.5a8add29.png",
    "fluorite.cf452cf1.png",
    "fluorite.b83d45cf.png",
  ],
  [
    "Alesh",
    "阿列什",
    "alesh.d7f457d2.png",
    "alesh.bfe6a583.png",
    "alesh.ca99268b.png",
  ],
  [
    "Estella",
    "埃特拉",
    "estella.38c423af.png",
    "estella.0c009bcd.png",
    "estella.b761d517.png",
  ],
  [
    "Catcher",
    "卡契尔",
    "catcher.bc6bcfaa.png",
    "catcher.d4e72ab0.png",
    "catcher.68b395f9.png",
  ],
];
export const characters: Character[] = rows.map(([en, zh, ...files]) => {
  const id = en.toLowerCase().replaceAll(" ", "-");
  return {
    id,
    name: { en, zh },
    version: "1.0",
    images: kinds.map((kind, index) => ({
      id: id + "-" + kind,
      kind,
      url: media + files[index],
      filename: files[index],
    })),
  };
});
