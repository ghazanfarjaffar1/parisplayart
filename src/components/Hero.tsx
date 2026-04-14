import { 
  Carousel, 
  CarouselContent, 
  CarouselItem, 
  CarouselNext, 
  CarouselPrevious 
} from '@/components/ui/carousel';

const BANNERS = [
  {
    id: 1,
    image: 'https://picsum.photos/seed/pop1/1200/400',
    title: 'Kids Character Collection',
    subtitle: 'Dinosaurs, Cars & More!'
  },
  {
    id: 2,
    image: 'https://picsum.photos/seed/pop2/1200/400',
    title: 'Elegant Home Decor',
    subtitle: 'Handcrafted PoP Art'
  },
  {
    id: 3,
    image: 'https://picsum.photos/seed/pop3/1200/400',
    title: 'DIY Painting Kits',
    subtitle: 'Unleash Your Creativity'
  }
];

export default function Hero() {
  return (
    <div className="container mx-auto px-4 py-4">
      <Carousel className="w-full overflow-hidden rounded-xl daraz-shadow">
        <CarouselContent>
          {BANNERS.map((banner) => (
            <CarouselItem key={banner.id}>
              <div className="relative h-[200px] md:h-[400px] w-full">
                <img 
                  src={banner.image} 
                  alt={banner.title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent flex flex-col justify-center px-8 md:px-16 text-white">
                  <h2 className="text-2xl md:text-5xl font-bold mb-2">{banner.title}</h2>
                  <p className="text-sm md:text-xl opacity-90">{banner.subtitle}</p>
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="left-4" />
        <CarouselNext className="right-4" />
      </Carousel>
    </div>
  );
}
