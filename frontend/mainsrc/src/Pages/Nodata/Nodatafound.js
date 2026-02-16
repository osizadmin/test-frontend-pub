import React from 'react'
import noItemfoundImage from './noItemfoundImage.svg'
import PropTypes from 'prop-types';

export const NotFound = ({ message }) => {
    return (
        <div className='noItemFound'>
            <div className='text-center'>
                <img src={noItemfoundImage} alt='noItem' className='noItemfoundImages' />
            </div>
            <div className='nofounttxt mb-4'>
                {message || 'No Data Found.'}
            </div>
        </div>
    )
}
NotFound.propTypes = {
    message: PropTypes.any.isRequired,
};

const Nodatafound = ({ message }) => {
    return (
        <div className='noItemFound text-center'>
            <div>
                <img
                    src={noItemfoundImage}
                    alt='noItemfoundImage'
                    className='img-fluid' loading="lazy" 
                />
            </div>
            <div className='nofounttxt mb-4'>
                {message || 'Nothing to display.'}
            </div>
        </div>
    )
}
Nodatafound.propTypes = {
    message: PropTypes.any.isRequired,
};

export default Nodatafound
