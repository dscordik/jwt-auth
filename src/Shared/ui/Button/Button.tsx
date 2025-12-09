import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    className?: string
}

const Button = (props: ButtonProps) => {
    const {className, children, ...otherProps} = props

    return (
        <button className={className} {...otherProps}>
            {children}
        </button>
    );
};

export default Button;