import React from 'react';
import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import pic1 from './assets/pic1.png';

const App = () => {
  const { t, i18n } = useTranslation();
  const [darkMode, setDarkMode] = useState(false);

    const toggleTheme = () => {
    setDarkMode((prev) => !prev);
  };

  useEffect(() =>{
    if(darkMode) {
        document.body.classList.add('dark-theme');
    }else {
        document.body.classList.remove('dark-theme');
    }
  }, [darkMode]);

  const handleChange = (event) => {
    i18n.changeLanguage(event.target.value);
  };

  return (
    <div className={`p-6  ${darkMode ? 'bg-black text-white' : 'bg-[#C4B5A5] text-black'}`}>
      <nav className="p-8 flex justify-between items-center">
        <div className=' p-10 font-bold text-lg'>{t('title')}</div>
        <div className="flex gap-10 items-center">
          <div className='hover:text-orange-700 hover:transition-all'>{t('title2')}</div>
          <div className='hover:text-orange-700 hover:transition-all'>{t('title3')}</div>
          <div className='hover:text-orange-700 hover:transition-all'>{t('title4')}</div>

          <select onChange={handleChange} defaultValue={i18n.language} className="border px-2 py-1 rounded-[6px]">
            <option value="en">{t('button')}</option>
            <option value="ru">{t('button2')}</option>
            <option value="uz">{t('button3')}</option>
          </select>

            <button onClick={toggleTheme} className='border px-4 py-2 rounded hover:bg-orange-600 hover:text-white transition-all hover:cursor-pointer hover:border-none'>
                {darkMode ? t('lightMode') : t('darkMode')}
            </button>
        </div>
      </nav>

      <div className="main p-25 flex items-center justify-around">
        <div className="text]">
            <h1 className='text-[32px]'>{t('text')}</h1>
            <p className='mt-[24px] mb-[24px]'>{t('description')}</p>
            <button className='border px-4 py-2 rounded-4xl bg-orange-600 border-none hover:bg-transparent hover:text-orange-600 hover:border-1'>{t('btn')}</button>
        </div>

        <div className="img">
            <img src={pic1} alt="" />
        </div>
      </div>
    </div>
  );
};

export default App;
