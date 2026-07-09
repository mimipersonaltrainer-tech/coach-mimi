/**
 * Gallery Images Data
 * Showcasing training sessions, transformations, and coaching moments
 */

export interface GalleryImage {
  id: string;
  title: string;
  category: "Fitness" | "Pickleball" | "Transformation" | "Nutrition";
  image: string;
  description: string;
}

export const GALLERY_IMAGES: GalleryImage[] = [
  {
    id: "1",
    title: "Personal Training Session",
    category: "Fitness",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663482837991/o7iYLpkyLHuaZxZbYxHgU5/gallery-training-1-SUhAnbgvNBfoempX2CEnqT.webp",
    description: "One-on-one fitness coaching with personalized instruction and form correction",
  },
  {
    id: "2",
    title: "Pickleball Match Action",
    category: "Pickleball",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663482837991/o7iYLpkyLHuaZxZbYxHgU5/gallery-pickleball-1-i4r5c2ZsxucJNGLXeZyuPU.webp",
    description: "Dynamic pickleball rally showcasing competitive play and technique",
  },
  {
    id: "3",
    title: "Pickleball Coaching",
    category: "Pickleball",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663482837991/o7iYLpkyLHuaZxZbYxHgU5/gallery-pickleball-2-3DjwwUVoFc9KbVTQz7Z9Yx.webp",
    description: "Professional instruction on proper paddle grip and court positioning",
  },
  {
    id: "4",
    title: "Client Transformation",
    category: "Transformation",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663482837991/o7iYLpkyLHuaZxZbYxHgU5/gallery-transformation-Nv7dMQedvR8f7RsmUfieh8.webp",
    description: "Real transformation results showing strength gains and fitness improvement",
  },
];

export const GALLERY_CATEGORIES = ["All", "Fitness", "Pickleball", "Transformation", "Nutrition"];
