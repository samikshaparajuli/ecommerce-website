// import React, { useState } from 'react'
//  const tempOpt=["High-to-Low", "Low-to-High","Default"]
// const Select = ({options=tempOpt}) => {
//     const [sortBy, SetSortBy]=useState()
//   return (
//     <div>
//        <select
//             value={sortBy}
//             onChange={(e) => SetSortBy(e.target.value)}
//             className="border border-gray-300 px-4 py-2 text-sm outline-none"
//           >

//            {options.map((p)=>(
//             <option value={p}>{p}</option>
//            ))} 
//           </select>
//     </div>
//   )
// }

// export default Select

const Select = ({ options, value, onChange, id }) => {
  return (
    <select
      id={id}
      value={value}
      onChange={onChange}
      className="border border-gray-300 bg-white px-4 py-2 text-sm text-black outline-none transition focus:border-black dark:border-gray-600 dark:bg-gray-800 dark:text-white dark:focus:border-white"
    >
      {options.map((item) => (
        <option
          key={item.value || item}
          value={item.value || item}
          className="bg-white text-black dark:bg-gray-800 dark:text-white"
        >
          {item.label || item}
        </option>
      ))}
    </select>
  )
}

export default Select
