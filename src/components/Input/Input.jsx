import style from './input.module.css';

export const Input = ({text, type, id, ...rest}) => {
    return (
        <div className={style.inputWrap}>
            <label htmlFor={id}>{text}</label>
            <input id={id} type={type} className={style.input} {...rest}/>
        </div>
    );
}