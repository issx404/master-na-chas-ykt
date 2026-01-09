# Application FORM

````
Полный props API компонента:

Prop	Тип	По умолчанию	Описание
title	String	"Оставить заявку"	Заголовок формы
description	String	"Заполните форму и мы перезвоним..."	Описание под заголовком
buttonText	String	"Отправить заявку"	Текст на кнопке
buttonLoadingText	String	"Отправка..."	Текст на кнопке при загрузке
commentPlaceholder	String	"Опишите вашу проблему..."	Плейсхолдер для комментария
showServiceSelect	Boolean	true	Показывать ли выбор услуги
preselectedService	String	""	Предустановленная услуга (скрывает селект)
defaultService	String	""	Услуга по умолчанию в селекте
sectionId	String	"application-form"	ID для якорных ссылок
showTitle	Boolean	true	Показывать заголовок
compact	Boolean	false	Компактный режим (меньше отступов)```


````

Emits API:
Событие Данные Описание
success formData Успешная отправка формы
error error Ошибка при отправке
submit formData Начало отправки формы```
