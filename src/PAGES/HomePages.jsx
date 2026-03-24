import Hero from "../Components/Hero";
import CardListings from "../Components/CardListings";
const firstName = "Ian";
const HomePage = () => {
  return (
    <>
      <Hero />
      <CardListings
        isHome={true}
        firstName={typeof firstName !== "undefined" ? firstName : undefined}
      />
    </>
  );
};

export default HomePage;
