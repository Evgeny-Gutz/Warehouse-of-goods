import style from './Header.module.css';
import { Button } from '../Button/Button';
import { Input } from '../Input/Input';
import Modal from '../Modal/Modal';
import { useState } from 'react';
import { useStorage } from '../../hooks/use-storage';



export const Header = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [currentStorage, setCurrentStorage] = useStorage('Products');

    const openCardForm = () => {
        setIsModalOpen(true);
    }
    const closeCardForm = () => {
        setIsModalOpen(false);
    }

    const hundleSubmit = (e) => {
        e.preventDefault();
        const product = {};
        const formData = e.target;
        product.name = formData.name.value;
        product.color = formData.color.value;
        product.size = formData.size.value;
        product.price = formData.price.value;
        product.supplier = formData.supplier.value;
        product.article = formData.article.value;

        console.log(currentStorage);

        setCurrentStorage(product);
        closeCardForm();
    }

 
    return (
        <header className={style.header}>
            <img src={'../../public/Bookmark.svg'} alt='logo'></img>
            <div className={style['header_side-bar']}>
                <p>Склад Наташи</p>
                <Button onClick={openCardForm}>Добавить товар</Button>
            </div>
            <Modal show={isModalOpen} onClose={closeCardForm}>
                <h2 className={style.h2}>Добавить товар на склад</h2>
                <form action="" className={style.formAddProduct} onSubmit={hundleSubmit}>
                    <Input id='name' type={'text'} placeholder={'Наименование товара'}/>
                    <Input id='color' type={'text'} placeholder={'Цвет товара'}/>
                    <Input id='size' type={'number'} placeholder={'Размер товара'}/>
                    <Input id='price' type={'number'} placeholder={'Цена закупки'}/>
                    <Input id='supplier' type={'text'} placeholder={'Поставщик товара'}/>
                    <Input id='article' type={'text'} placeholder={'Артикул'}/>
                    <Button>Добавить</Button>
                </form>
            </Modal>
        </header>
    );
}

