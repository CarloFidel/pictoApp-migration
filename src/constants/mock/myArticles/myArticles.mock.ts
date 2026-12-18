export interface MyArticle {
    id: string
    title: string
    subtitle: string
    readingTime: number
    imageUrl: string
}

export const MY_ARTICLES: MyArticle[] = [
    {
        id: 'article-1',
        title: 'Rutinas diarias',
        subtitle: 'Organiza las actividades de cada día.',
        readingTime: 3,
        imageUrl: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=800&q=80',
    },
    {
        id: 'article-2',
        title: 'Comunicación en casa',
        subtitle: 'Expresa necesidades y emociones en familia.',
        readingTime: 5,
        imageUrl: 'https://images.unsplash.com/photo-1609220136736-443140cffec6?auto=format&fit=crop&w=800&q=80',
    },
    {
        id: 'article-3',
        title: 'Prepararse para salir',
        subtitle: 'Recuerda los pasos antes de salir de casa.',
        readingTime: 4,
        imageUrl: 'https://images.unsplash.com/photo-1473755504818-b72b6dfdc226?auto=format&fit=crop&w=800&q=80',
    },
]
