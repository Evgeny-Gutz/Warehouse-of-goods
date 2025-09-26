import style from './ProductsList.module.css';



export const ProductsList = ({products}) => {

    const ProductCard =  
            <div className={style.card}>
                <p>Наименоание товара</p>
                <div className={style.cardDescription}>
                    <div className={style.leftSide}>
                        <p>Артикул:</p>
                        <p>Поставщик</p>
                        <p>Цена закупки</p>
                        <p>Размер</p>
                        <p>Цвет</p>
                    </div>
                    <div className={style.rightSide}>
                        <p>123456</p>
                        <p>Махмут</p>
                        <p>1250 р</p>
                        <p>46</p>
                        <p>Бирюзовый</p>
                    </div>
                </div>
            </div>;

    return (
        
        <div className={style.table}>
            {products.map(({name, article, supplier, price, size, color})=> (
                <li key={article}>
                    <div className={style.card}>
                        <p>{name}</p>
                        <div className={style.cardDescription}>
                            <div className={style.leftSide}>
                                <p>Артикул:</p>
                                <p>Поставщик</p>
                                <p>Цена</p>
                                <p>Размер</p>
                                <p>Цвет</p>
                            </div>
                            <div className={style.rightSide}>
                                <p>{article}</p>
                                <p>{supplier}</p>
                                <p>{price}</p>
                                <p>{size}</p>
                                <p>{color}</p>
                            </div>
                        </div>
                    </div>
                </li>
            ))}
        </div>
    );
}