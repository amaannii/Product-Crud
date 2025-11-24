import React from 'react'
import { Link } from 'react-router-dom';

function Sidebar({option}) {
    return (
        <>
            <div className='h-[100vh] w-[100px] bg-gradient-to-r from-stone-500 via-stone-600 to-stone-800 flex flex-col justify-center items-center gap-35'>
                <div className="relative group inline-block">
                    <img onClick={()=>option(0)}
                        src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAwCAYAAABXAvmHAAAACXBIWXMAAAsTAAALEwEAmpwYAAABxElEQVR4nO2Zy0rDQBSGB0HdFX0Nda2voD6Dbn0FQcUn8FJvO0HwNdR9F/n/SM+Jiy5V2oW68LIRlcjUqqgtkkuTKcwHZ9Ok9PvTk5lDYozH48mVi/PzKQWqAqgCT0rGXQu4isg54wqqOqLAgQBvPaX/1qVxRV7IswTiX2VcwF75NPLqQoB2z5OvAxtAgZ208upCAAGiQQ/wONABNIO8+gA5IMBDWnkh7wf6JhZAXGih7QwBNsr2N1EYTqbcyOx3JowLCLmXOABQNa7QGeZOE7TOSRAEw8YlOiF2/2mnF3vlnZP/fU8IuWVXGLtLd0qE3HSm5z0ezzeNRmM0IucVOBSyJWRTgLVGrVb5OqdWq9jP2sfIlj3XPpFQ1RFTFvV6fVzJdSFve6z1d23pj7rrMczd2ONhGI4VJm7XcAFWs0yh3aZSIVf6vj9EQTBj1/S8xLXLdKphON0XeQWWBHjul7z+3K2XcxOP43hIyP0CxONfbbVvfzuzvJLHRcvrd0sdZQqR9ZlPTv/EVip5ARbLltdO1YGF5AHIZtni+lnAdeIApUvzZ/kA6gOw4ADAVdnSmuVVVHvcdSPEpQKziQN4PB6PKYJ3RXMTHoFiH4AAAAAASUVORK5CYII="
                        alt="gender-neutral-user"
                        className="rounded-md w-[40px] h-auto"
                    />

                    <div 
                        className="absolute right-0 text-stone-300 font-semibold rounded-md opacity-0 transition-opacity duration-300 ease-in-out group-hover:opacity-100"
                    >
                        USERS
                    </div>
                </div>
                <div className="relative group inline-block">
                    <img onClick={()=>option(1)} className="rounded-md w-[40px] h-auto" src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADIAAAAyCAYAAAAeP4ixAAAACXBIWXMAAAsTAAALEwEAmpwYAAABGUlEQVR4nO3WQUrDQBTG8W/VLqRexEWvpD2H1Ku46kUa6PftgvNKce4hLlvS4kYo1skkeeIb+C8zmV+SBwFuWG3b3iVSJh1/29ceJdcmid29UWsl8rXkIH0hdsFsqiDeyFXpIWpArGu3e+qF2EsPRn5MDUnSZyKXRYjzXEj7Xk+y1huRjol8PzTNYtS5GAJiJfPSfZM1blwbYpceR5uLISGpz7zEmnJZvW950BAQ+QoB0T+DJOnZzGZX9zebGbl2Dznc8D+UyXv3ECPXOef5VUTOcyNf/EM0TgiIfIWAyFcIiHyFgMhXCIh8hYDIVwiIfIWAyFcIiHyFgMhXCIh8hYDIVwiIfIWAyFcIiP4ahGymPuRPJWn7/eAnqAiZiK+NmdkAAAAASUVORK5CYII="
                        alt="gender-neutral-user"></img>
                    <div 
                        className="absolute right-0 left-[-23px] text-center text-stone-300 font-semibold rounded-md opacity-0 transition-opacity duration-300 ease-in-out group-hover:opacity-100"
                    >
                        PRODUCTS
                    </div>
                </div>
                <div className="relative group inline-block">
                    <Link to='/'>
                    <img className="rounded-md w-[40px] h-auto" src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAACXBIWXMAAAsTAAALEwEAmpwYAAAD6klEQVR4nO2az49URRDHGw3+AD2oyMGDEWME9aAXf4H+GcaEGBJ/gL9iNB7Y4FEvymoEYzwKJzdugiGsGG5cyCaQ/n77zavaH67RVaOJJkCiLERDcEgthCzrvjc9O/N6ZmffJ6nbzOuu6uqq6up2rqampqampqYmMaOjozdOe7/BZHx8/FY3yDQajc0KvCXAQSVzAf5WsrlILiiQCfm1/XYihEfcSmby5Mm7hHxPycYSysbKpJJ7sizb6FYKWZZtVGBYgHMdKL5Yziuwr68N0Ww21yjwogBnuqj49QKcFfJ1G8v1E6p6p5LHKlN8kQjwnQVP1w/k3m8R8odUyl8zAvmLkg/3VHkN4TFzy9TKL/CEMxrCE71MbX+2MVlLfUcsxU16/9RUCPd579d579eSvNsU0RB2KjlSkCaLPOG0AA8l3/NC/hzrquL9O6p6W+z3zTBCvhK7tWwulnZdKpT8JmJiFwV431Z4uePYfxUYEuCfCA87miQ7ZFm2ScgPI+Txbo0p5FYF/mhlhBx4zQ0q6v29AkiroGjxxA2yEbSFJwj5iRtkhNzaIiacT1oyT3j/rJAvTwH3pBrTDkil8QAYSjMRYO+CQc9abk8yrupNSv5YEgu0+oMP+WnPLH/F+LtKM4L3W6o89e0vGHi7S0SWZetLj9zev1mJ8kJ+VjDokWazeYNLyHz3qNgLRqpQ/vMi5W1fusQo8GpJHAjddvsvCga6JMBhAUbbkAMCPN/pvCa8f7IkE8x109LDMYeSZciejttvJd+fPX78lo6Vn/Z+gwD/VWEAIX/vZG4zMzM3l32/K2Xx9BUDXKrEA4Df+t4A/yt4umuAob7fApUEQfLLiRCecx1inaUkQTAmDZo7ukFNg5GF0Jjd97mEmDeVGOCr5KVwDrzgEmE9RnPzkgzzxqo+DDUajc0pJjHci+PwfPoDfipxf3GpkBC25cBLKRsiV2+diwssYLdbtS0xYG5gG6Ma0xQFPnYD3BbXUuXJ05XfGmc9uBhR75+JuocMYWe3xixFyUMRtf5FJT/opFFi/7WAJ8C/EeONJXs4kef5HQLMRkzK5FcF3p06ceL2NoucXWWpbtG+n7ULW5eSySx7MOa+bsEkzynwrZBv58DT+alT91tj01bZTnXW3bG7vfnytqTCW2rfV9YBboWQj1b6JihC+W7GmmVhJacA3ydXHpjt2coXxISjCQ0wlnzPxyDkDnPLKl3eUl3fPZNbyPx7H/Kjdt75tBRgziq8vnka18a22C0AO9jnYt9YUYovhQIP2F2d9QKvPoj+q2CVzVgj1sxIcp7vJdY+s5ddtrq96CfW1NTU1NTUuFXPZcmWLLJWVCPcAAAAAElFTkSuQmCC"
                        alt="gender-neutral-user"></img>
                        </Link>
                    
                        <button
                            className="absolute left-[-10px] right-0 text-center text-stone-300 font-semibold rounded-md opacity-0 transition-opacity duration-300 ease-in-out group-hover:opacity-100">
                            LOGOUT
                        </button>
                    
                </div>
            </div>
        </>
    )
}

export default Sidebar