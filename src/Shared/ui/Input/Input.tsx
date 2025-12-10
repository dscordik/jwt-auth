import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    className?:string
}

const Input = (props: InputProps) => {
    const {className, ...otherProps} = props

    return (
        <input className={className} {...otherProps}/>
    );
};

export default Input;