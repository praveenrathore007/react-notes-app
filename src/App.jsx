// import React, { useState } from 'react'

// const App = () => {
//   const[title, SetTitle] =useState('')
//   const[details, SetDetails] =useState('')
//   const submithandler = (e) => {
//     e.preventDefault()
//     console.log(title,details)

//     SetTitle(' ')
//     SetDetails('')
//   }
//   return ( 
//     <div className='bg-black lg:flex  text-white h-screen'>
//       <form onSubmit={(e) => {
//         submithandler(e)
//       }} className='flex justify-between lg:w-1/2 items-start gap-4 lg:gap-2 flex-col p-10'>
//            <h1 className='text-4xl font-bold'>Write Note</h1>

//            {/*------------------------ PEHLA INPUT AREA ---------- */}
//         <input className='
//         px-5 w-full font-medium py-2 border-2 outline-none rounded' type="text" placeholder='Enter Title'
//         value={title}
//         onChange={(e)=> {
//            SetTitle(e.target.value)
//         }} />

//         {/* ----------------------------DUSRA INPUT AREA ----------------- */}
//         <textarea className='
//         px-5 w-full font-medium h-32 py-2 border-2 outline-none rounded' type="taxt"
//           placeholder='Write Now' 
//           value={details}
//           onChange={(e)=>{
//             SetDetails(e.target.value)
//           }}></textarea>

//         <button className='w-full bg-white outline-none active:scale-95 font-bold text-black px-5 py-2 rounded'>Add Note</button>
//         </form>
//         <div className=' lg:w-1/2 lg:border-l-2 sm:border-t-2 lg:border-t-0  p-10'>
//         <h1 className='text-4xl font-bold'>Your Notes</h1>
//         <div className='flex flex-wrap gap-5 mt-5 h-full overflow-auto ' id='Card'>
//           <div className='h-52 w-38 rounded-2xl bg-white'></div>
//           <div className='h-52 w-38 rounded-2xl bg-white'></div>
//           <div className='h-52 w-38 rounded-2xl bg-white'></div>
//           <div className='h-52 w-38 rounded-2xl bg-white'></div>
//           <div className='h-52 w-38 rounded-2xl bg-white'></div>
//           <div className='h-52 w-38 rounded-2xl bg-white'></div>


//         </div>

//         </div>
//     </div>
//   )
// }

// export default App


// import { useState } from 'react'

// const App = () => {

//   const [title, setTitle] = useState('')
//   const [details, setDetails] = useState('')

//   const [task, setTask] = useState([])

//   const submitHandler = (e) => {
//     e.preventDefault()

//     const copyTask = [...task];

//     copyTask.push({ title, details })

//     setTask(copyTask)

//     setTitle('')
//     setDetails('')
//   }


//   const deleteNote = (idx) => {
//     const copyTask = [...task];

//     copyTask.splice(idx, 1)

//     setTask(copyTask)
//   }

//   return (
//     <div className='min-h-screen lg:flex bg-zinc-950 text-white'>

//       <form onSubmit={(e) => {
//         submitHandler(e)
//       }} className='flex gap-4 lg:w-1/2 p-10 flex-col items-start'>

//         <h1 className='text-4xl mb-2 font-bold'>Write Notes</h1>

//         {/* PEHLA INPUT FOR HEADING */}
//         <input
//           type="text"
//           placeholder='Enter Title'
//           className='px-5 w-full font-medium py-2 border-2 outline-none rounded '
//           value={title}
//           onChange={(e) => {
//             setTitle(e.target.value)
//           }}
//         />

//         {/* DETAILED VALA INPUT  */}
//         <textarea
//           type="text"
//           className='px-5 w-full font-medium h-32 py-2 flex items-start flex-row border-2 outline-none  rounded '
//           placeholder='Write Now-'
//           value={details}
//           onChange={(e) => {
//             setDetails(e.target.value)
//           }}
//         />

//         <button
//           className='bg-white font-bold active:scale-95  w-full outline-none  text-black px-5 py-2 rounded'
//         >
//           Add Note
//         </button>

//       </form>
//       <div className='lg:w-1/2 lg:border-l-2  p-10'>
//         <h1 className='text-4xl font-bold'>Recent Notes</h1>
//         <div className='flex flex-wrap items-start justify-start gap-5 mt-6 h-[90%] overflow-auto'>
//           {task.map(function (elem, idx) {

//             return <div key={idx} className=" flex justify-between flex-col items-start relative h-52 w-40 bg-cover rounded-xl text-black pt-9 pb-4 px-4 bg-[url('https://static.vecteezy.com/system/resources/previews/037/152/677/non_2x/sticky-note-paper-background-free-png.png')]">
//               <div>
//                 <h3 className='leading-tight text-lg font-bold'>{elem.title}</h3>
//                 <p className='mt-2 leading-tight text-xs font-semibold text-gray-600'>{elem.details}</p>
//               </div>
//               <button onClick={() => {
//                 deleteNote(idx)
//               }} className='w-full cursor-pointer active:scale-95 bg-red-500 py-1 text-xs rounded font-bold text-white'>Delete</button>
//             </div>
//           })}
//         </div>
//       </div>
//     </div>
//   )
// }

// export default App



import { useState } from 'react'

const App = () => {

  const [title, setTitle] = useState('')
  const [details, setDetails] = useState('')
  const [task, setTask] = useState([])

  const submitHandler = (e) => {
    e.preventDefault()

    if (!title.trim() && !details.trim()) return

    const copyTask = [...task]

    copyTask.push({
      title: title.trim(),
      details: details.trim()
    })

    setTask(copyTask)

    setTitle('')
    setDetails('')
  }

  const deleteNote = (idx) => {
    const copyTask = [...task]

    copyTask.splice(idx, 1)

    setTask(copyTask)
  }

  return (
    <div className='min-h-screen bg-zinc-950 text-white lg:flex'>

      {/* LEFT SIDE - CREATE NOTE */}
      <form
        onSubmit={submitHandler}
        className='lg:w-1/2 min-h-screen p-6 md:p-10 lg:p-14 flex flex-col justify-center'
      >

        <div className='w-full max-w-xl mx-auto'>

          {/* Heading */}
          <div className='mb-8'>
            <p className='text-sm text-blue-400 font-semibold mb-2'>
              MY NOTES
            </p>

            <h1 className='text-4xl md:text-5xl font-bold tracking-tight'>
              Write your ideas.
            </h1>

            <p className='text-zinc-500 mt-3'>
              Capture your thoughts, ideas and important things.
            </p>
          </div>

          {/* Form Card */}
          <div className='bg-zinc-900 border border-zinc-800 rounded-2xl p-5 md:p-6 shadow-2xl'>

            {/* Title */}
            <div className='mb-5'>
              <label className='block text-sm font-semibold text-zinc-300 mb-2'>
                Note Title
              </label>

              <input
                type='text'
                placeholder='Enter your title...'
                className='px-4 w-full py-3 bg-zinc-950 border border-zinc-700
                text-white placeholder-zinc-600 rounded-xl outline-none
                focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20
                transition duration-200'
                value={title}
                onChange={(e) => {
                  setTitle(e.target.value)
                }}
              />
            </div>

            {/* Details */}
            <div className='mb-5'>
              <label className='block text-sm font-semibold text-zinc-300 mb-2'>
                Note Details
              </label>

              <textarea
                className='px-4 w-full h-40 py-3 bg-zinc-950
                border border-zinc-700 text-white
                placeholder-zinc-600 rounded-xl outline-none
                focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20
                transition duration-200 resize-none'
                placeholder='Write your note here...'
                value={details}
                onChange={(e) => {
                  setDetails(e.target.value)
                }}
              />
            </div>

            {/* Add Button */}
            <button
              className='w-full bg-white hover:bg-zinc-200
              text-black font-bold py-3 rounded-xl
              cursor-pointer active:scale-[0.98]
              transition duration-200'
            >
              + Add Note
            </button>

          </div>

          {/* Small Info */}
          <p className='text-xs text-zinc-600 mt-4 text-center'>
            Your notes are stored only in this session.
          </p>

        </div>

      </form>


      {/* RIGHT SIDE - RECENT NOTES */}
      <div className='lg:w-1/2 min-h-screen lg:border-l border-zinc-800 p-6 md:p-10 lg:p-14 overflow-auto'>

        <div className='max-w-2xl mx-auto'>

          {/* Notes Header */}
          <div className='flex items-end justify-between mb-8'>

            <div>
              <p className='text-sm text-zinc-500 mb-2'>
                YOUR COLLECTION
              </p>

              <h1 className='text-3xl md:text-4xl font-bold'>
                Recent Notes
              </h1>
            </div>

            <div className='bg-zinc-900 border border-zinc-800
            px-4 py-2 rounded-full text-sm font-semibold text-zinc-400'>
              {task.length} {task.length === 1 ? 'Note' : 'Notes'}
            </div>

          </div>


          {/* Empty State */}
          {task.length === 0 ? (

            <div className='border border-dashed border-zinc-800
            rounded-2xl p-10 text-center bg-zinc-900/40'>

              <div className='text-5xl mb-4'>
                📝
              </div>

              <h2 className='text-xl font-bold text-zinc-300'>
                No notes yet
              </h2>

              <p className='text-zinc-600 text-sm mt-2'>
                Create your first note from the left side.
              </p>

            </div>

          ) : (

            /* Notes */
            <div className='grid grid-cols-1 sm:grid-cols-2
            lg:grid-cols-2 xl:grid-cols-3 gap-5'>

              {task.map(function (elem, idx) {

                return (

                  <div
                    key={idx}
                    className="group flex justify-between flex-col
                    relative min-h-56 w-full
                    bg-cover bg-center
                    rounded-2xl text-black
                    pt-10 pb-4 px-4
                    shadow-lg
                    hover:-translate-y-2
                    hover:shadow-2xl
                    transition-all duration-300
                    overflow-hidden"
                    style={{
                      backgroundImage:
                        "url('https://static.vecteezy.com/system/resources/previews/037/152/677/non_2x/sticky-note-paper-background-free-png.png')"
                    }}
                  >

                    {/* Note Content */}
                    <div>

                      <h3 className='leading-tight text-lg font-bold '>
                        {elem.title || 'Untitled Note'}
                      </h3>

                      <p className='mt-3 leading-relaxed text-xs
                      font-semibold text-gray-600 line-clamp-6 '>
                        {elem.details || 'No details added.'}
                      </p>

                    </div>


                    {/* Delete Button */}
                    <button
                      onClick={() => {
                        deleteNote(idx)
                      }}
                      className='w-full cursor-pointer
                      active:scale-95
                      bg-red-500 hover:bg-red-600
                      py-2 text-xs rounded-lg
                      font-bold text-white
                      transition duration-200'
                    >
                      Delete Note
                    </button>

                  </div>

                )

              })}

            </div>

          )}

        </div>

      </div>

    </div>
  )
}

export default App