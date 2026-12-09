import type { ImageMetadata } from "astro";
import methaneImage from "../assets/images/pages/blog/methane_monitoring.jpg";
import wialonImage from "../assets/images/pages/blog/wialon_integration.jpg";
import ecoDrivingImage from "../assets/images/pages/blog/corporate_safety.jpg";
import trackerImage from "../assets/images/pages/blog/tracker_comparison.jpg";
import satelliteImage from "../assets/images/pages/satellite/earth-observation.jpg";

// ─────────────────────────────────────────────────────────────
//  ОБЛОЖКИ СТАТЕЙ БЛОГА
// ─────────────────────────────────────────────────────────────
//
// Одна карта на весь сайт: страница статьи, список блога и блок
// «Последние статьи» на главной берут обложку отсюда. Раньше карта была
// заведена в каждом шаблоне своя, и у новых статей обложка на главной
// подменялась случайной картинкой — той, что стояла в неполной копии.
//
// Как задать обложку новой статье:
//   1. Положите картинку в src/assets/images/pages/blog/
//   2. Добавьте её импорт выше и строку в карту ниже (ключ — любой,
//      по смыслу статьи).
//   3. В src/i18n/content/blog_posts.ts у статьи укажите imgKey: "ваш-ключ"
//      — одинаково во всех трёх языках.
//
// Горизонтальная, желательно от 1600 px по ширине: сайт сам сожмёт её
// в WebP под нужные размеры.
export const blogImages: Record<string, ImageMetadata> = {
	methane: methaneImage,
	wialon: wialonImage,
	eco: ecoDrivingImage,
	tracker: trackerImage,
	taxi_fraud: ecoDrivingImage,
	agri: wialonImage,
	tachograph: trackerImage,
	special_equipment: methaneImage,
	satellite: satelliteImage,
};

// Обложка по ключу. Если ключ забыли добавить в карту, статья выйдет с
// обложкой по умолчанию, а не со сломанной картинкой.
export function getBlogImage(imgKey?: string): ImageMetadata {
	return (imgKey && blogImages[imgKey]) || methaneImage;
}
