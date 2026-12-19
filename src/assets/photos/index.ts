/**
 * 宿の写真。本物の写真が届くまでの見本として、写真ライブラリの AI で生成したイメージ写真を使っている。
 * 実在の宿の写真ではないので、本番公開前にすべて宿からいただいた写真に差し替える（WebP・横幅 1200〜1536px）
 * どの写真を入れたかは CLAUDE.md の「写真」
 */
import exterior from './exterior.webp'
import food from './food.webp'
import hero from './hero.webp'
import meal1 from './meal1.webp'
import meal2 from './meal2.webp'
import room1 from './room1.webp'
import room2 from './room2.webp'
import spot1 from './spot1.webp'
import spot2 from './spot2.webp'
import welcome from './welcome.webp'

type PhotoSet = {
  hero: string
  exterior: string
  welcome: string
  lounge: string
  room1: string
  room2: string
  meal1: string
  meal2: string
  food: string
  /** お食事のページの「お料理の例」の写真。省けば food。food が料理の写真でない宿は null にして写真を出さない */
  dish?: string | null
  spot1: string
  spot2: string
  bath1?: string
  bath2?: string
}

export const photos: PhotoSet = {
  /** トップの大きな写真・宿泊プランのページの上（木々に囲まれた木造りの建物） */
  hero,
  /** トップの WELCOME の1つ目・アクセス・ご利用案内のページの上（入口までの草花） */
  exterior,
  /** トップの WELCOME の2つ目・B案のトップ（ダイニング） */
  welcome,
  /** 館内施設のページの上（ダイニング） */
  lounge: welcome,
  /** 客室（ツイン） */
  room1,
  /** 客室（トリプル） */
  room2,
  /** お料理・WELCOME の3つ目（パスタのディナー） */
  meal1,
  /** お料理（朝食） */
  meal2,
  /** 土地の魅力（近郊の野菜） */
  food,
  /** お料理の例（パスタ） */
  dish: meal1,
  /** 周辺の景色（オホーツク海の流氷） */
  spot1,
  /** 周辺観光のページの上・A案のトップ（紅葉の湖） */
  spot2,
}
