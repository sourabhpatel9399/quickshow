import React, { useEffect, useState } from 'react'
import { dummyShowsData } from '../../assets/assets';
import Loading from '../../components/Loading';
import Title from './Title';
import { CheckIcon, StarIcon } from 'lucide-react';
import { kConverter } from '../../lib/kConverter';

const AddShow = () => {
  const currency = import.meta.env.VITE_CURRENCY;
  const [nowPlayingMovies, setNowPlayingMovies] = useState([]);
  const [selectedMovie, setselectedMovie] = useState(null);
  const [dateTimeSelection, setdateTimeSelection] = useState({});
  const [dateTimeInput, setdateTimeInput] = useState("");
  const [showPrice, setshowPrice] = useState("");

  const fetchNowPlayingMovies = async () => {
    setNowPlayingMovies(dummyShowsData)
  }
const handleDateTime=()=>{
  if(!dateTimeInput) return;
  const [date,time] = dateTimeInput.split("T")
  if(!date || !time) return;

  setdateTimeSelection((prev)=>{
   const times = prev[date] || [];
    if(!times.includes(time)){
      return {...prev,[date]:[...times,time]}
    }
    return prev;
  })
};
  useEffect(() => {
    fetchNowPlayingMovies()
  }, [])



  return nowPlayingMovies.length > 0 ? (
    <>
      <Title text1="Add" text2="Shows" />
      <p className='mt-10 text-lg font-medium '>Now Playing Movies</p>
      <div className='overflox-x-auto pb-4'>
        <div className='group flex flex-wrap gap-4 mt-4 w-max'>
          {nowPlayingMovies.map((movie) => (
            <div key={movie.id} className={`relative max-w-40 cursor-pointer group-hover:not-hover:opacity-40 hover:translate-y-1 transition duration-300`} onClick={() => setselectedMovie(movie.id)}>
              <div className='relative rounded-lg overflow-hidden'>
                <img src={movie.poster_path} alt="" className='w-full object-cover brightness-90' />
              </div>
              <div className='text-sm flex items-center justify-between p-2 bg-black/70 w-full absolute bottom-0 left-0 '>
                <p className='flex items-center gap-1 text-gray-400'>
                  <StarIcon className='w-4 h-4 text-primary fill-primary' />
                  {(movie.vote_average).toFixed(1)}</p>
                <p className='text-gray-300'>{kConverter(movie.vote_count)} Votes</p>
              </div>
              {selectedMovie === movie.id && (
                <div className='absolute top-2 right-2 flex items-center justify-center bg-primary h-6 w-6 rounded'>
                  <CheckIcon className='w-4 h-4 text-white' strokeWidth={2.5} />
                </div>
              )}
              <p className='font-medium truncate'>{movie.title}</p>
              <p className='text-gray-400 text-sm'>{movie.release_date}</p>
            </div>
          ))}
        </div>
        <div className="mt-8">
          <label className='block text-sm font-medium mb-2'>Show Price</label>
          <div className='inline-flex items-center gap-2 border border-gray-600 rounded px-3 py-2 rounded-md'>
            <p className='text-gray-400 text-sm'>{currency}</p>
            <input min={0} type="number" value={showPrice} onChange={(e) => setshowPrice(e.target.value)} placeholder='Enter Show price' className='outline-none' />
          </div>
           </div>
          <div className="mt-6">
            <label className='block text-sm font-medium mb-2'>Date time</label>
            <div className='inline-flex items-center gap-2 border border-gray-600 rounded px-3 py-2 rounded-md'>
              <input  type="datetime-local" value={dateTimeInput} onChange={(e) => setdateTimeInput(e.target.value)} className='outline-none' />
              <button onClick={handleDateTime} className='bg-primary/80 text-white px-3 py-2 text-sm rounded-lg hover:bg-primary cursor-pointer '>Add Time</button>
            </div>
          </div>
        </div>
      
    </>
  ) : <Loading />
}

export default AddShow
