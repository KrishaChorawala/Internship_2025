export default function Button({type,name,onClick})
{
    console.log(type,name,onClick);
    return(
        <button type={type} onClick={onClick}>{name}</button>
    )
}
