import { NavLink } from 'react-router-dom';
import CardMenu from '../components/CardMenu';
import FormButton from '../components/FormButton';
import Summary from '../components/Summary';

const Home = () => {
  return (
    <div className='home' id='home'>
      <div className='container m-auto w-[90%] md:w-[70%] lg:w-[50%]'>
        <Summary />
        <CardMenu />
        <FormButton />
      </div>
    </div>
  );
};

export default Home;
