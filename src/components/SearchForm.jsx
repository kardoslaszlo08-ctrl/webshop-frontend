import React from 'react'
import { CiSearch } from "react-icons/ci";
import { VscClearAll } from "react-icons/vsc";



export const SearchForm = ({ searchedText, setSearchedText, handleSearch ,handleClearSearch}) => {
    return (
        <div className='text-center mb-2'>
            <label className="input">
                <input type="search" required placeholder='Search by brand or name'
                    value={searchedText} onChange={(e) => setSearchedText(e.target.value)} />

                <button onClick={handleSearch}
                    disabled={searchedText.trim().length == 0}
                    className='btn btn-ghost btn-circle'>
                    <CiSearch />
                </button>
            </label>
            {searchedText &&
                <button title='Keresés törlése' className='btn btn-ghost '
                onClick={handleClearSearch}>
                    <VscClearAll size={18} className='text-red-600' />
                </button>}
        </div>
    )
}
