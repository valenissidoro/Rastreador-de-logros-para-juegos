import './UrlBox.css';
export default function UrlBox({onChange, value}){
    return (
        <input value={value} placeholder="Nueva Url" type="url" className="url-box" onChange={(e)=>onChange(e.target.value)}/>

    )
}