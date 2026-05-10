import Header from './Header';
import CardPizza from './CardPizza';

const Home = () => {
  return (
    <main>
      <Header />

      <section className="container my-5">
        <div className="row g-4">
          <div className="col-12 col-md-4">
            <CardPizza
              name="Napolitana"
              price={5950}
              ingredients={['mozzarella', 'tomates', 'jamón', 'orégano']}
              img="https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=800&q=80"
            />
          </div>

          <div className="col-12 col-md-4">
            <CardPizza
              name="Española"
              price={6950}
              ingredients={['mozzarella', 'gorgonzola', 'parmesano', 'provolone']}
              img="https://images.unsplash.com/photo-1594007654729-407eedc4be65?auto=format&fit=crop&w=800&q=80"
            />
          </div>

          <div className="col-12 col-md-4">
            <CardPizza
              name="Pepperoni"
              price={6950}
              ingredients={['mozzarella', 'pepperoni', 'orégano']}
              img="https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=800&q=80"
            />
          </div>
        </div>
      </section>
    </main>
  );
};

export default Home;