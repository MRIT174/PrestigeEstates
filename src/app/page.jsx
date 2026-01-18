import Banner from "@/components/home/Banner";
import FFeaturedProperties from "@/components/home/FeaturedProperties";
import PropertyCategories from "@/components/home/PropertyCategories";
import Statistics from "@/components/home/Statistics";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import { authOptions } from "@/lib/authOptions";
import { getServerSession } from "next-auth";



export default async function Home() {
  const session = await getServerSession(authOptions);

  return (
    <>
    <Banner/>
    <FFeaturedProperties/>
    <PropertyCategories/>
    <WhyChooseUs/>
    <Statistics/>
    </>
  );
}
