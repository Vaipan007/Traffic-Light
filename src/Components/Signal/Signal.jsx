import './Signal.css'
export const Signal = ({color, isActive}) => {
    console.log(color)
    return (
        <div className="signal" style={{backgroundColor:`${isActive? color : 'lightGrey'}`}}>
            
        </div>
    )
}

