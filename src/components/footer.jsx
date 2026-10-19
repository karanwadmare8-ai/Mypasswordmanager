import React from 'react'
import loveIcon from '../assets/love.png'

const Footer = () => {
    return (
        <footer className="bg-blue-500 text-white py-4 w-full mt-auto shadow-md">
            <div className="container mx-auto flex items-center justify-center gap-2 text-sm font-medium">
                <span>Created with</span>
                <img src={loveIcon} alt="love" className="w-4 h-4 object-contain inline-block" />
                <span>by Karan</span>
            </div>
        </footer>
    )
}

export default Footer