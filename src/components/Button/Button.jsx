import classNames from 'classnames';
import style from './Button.module.css';

export const Button = ({children, className, ...rest}) => {
    return (
        <button className={classNames(style.button, className)} {...rest}>{children}</button>
    );
}