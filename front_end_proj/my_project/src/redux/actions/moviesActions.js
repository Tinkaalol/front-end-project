export const SET_MOVIES ="SET_MOVIES";
export const SET_EDITING_MOVIE="SET_EDITING_MOVIE";

export const fetchMovies=()=>async(dispatch)=>{
    const res=await fetch("http://localhost:3001/movies");
    const data =await res.json();

    dispatch({
        type:SET_MOVIES,
        payload:data
    })
}

export const addMovie=(movie)=>async(dispatch)=>{
    await fetch("http://localhost:3001/movies",{
        method:"POST",
        headers:{"Content-Type":"application/json"},
        body:JSON.stringify(movie)
    })

    dispatch(fetchMovies());
}

export const deleteMovie =(id)=>async(dispatch)=>{
    await fetch(`http://localhost:3001/movies/${id}`,{
        method:"DELETE"
    })


    dispatch(fetchMovies());
}

export const updateMovie =(id,movie)=>async(dispatch)=>{
    await fetch(`http://localhost:3001/movies/${id}`,{
        method:"PATCH",
        headers:{"Content-Type":"application/json"},
        body:JSON.stringify(movie),
    })

    dispatch(fetchMovies());
};

export const setEditingMovie=(movie)=>({
    type:"SET_EDITING_MOVIE",
    payload:movie
})