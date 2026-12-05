/**
 * 宿の写真。本物の写真が届くまでの見本として、AI（Figma の画像生成）で作ったイメージ写真を使っている（ふきのとうの見本で作ったものの流用。わにの家の料理・網走湖の写真はまだない）。
 * 実在の宿の写真ではないので、本番公開前にすべて宿からいただいた写真に差し替える（WebP・横幅 1200〜1536px）
 * 写真を足すときは、ここに追加してから各ページで使う
 */
import breakfast from './breakfast.webp'
import dining from './dining.webp'
import driftice from './driftice.webp'
import entrance from './entrance.webp'
import hero from './hero.webp'
import lawn from './lawn.webp'
import pond from './pond.webp'
import stars from './stars.webp'
import triple from './triple.webp'
import twin from './twin.webp'
import vegetables from './vegetables.webp'

export const photos = {
  /** 外観（木々に囲まれた木造りの建物） */
  hero,
  /** 玄関（入口までのアプローチの草花） */
  entrance,
  /** ツインのお部屋 */
  twin,
  /** トリプルのお部屋 */
  triple,
  /** ダイニング */
  dining,
  /** 朝食（卵料理・サラダ・パン・コーヒー） */
  breakfast,
  /** 近郊の野菜の畑 */
  vegetables,
  /** 木々に囲まれた芝生の丘 */
  lawn,
  /** 紅葉の湖 */
  pond,
  /** 星空 */
  stars,
  /** オホーツク海の流氷（Figma の画像生成で作った、わにの家用のイメージ写真） */
  driftice,
}
