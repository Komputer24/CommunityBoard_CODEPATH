const Opening = (props) => {
    return (
        <a href="https://www.chess.com">
            <td>
                <img src = {props.image} width="350px" height="350px"/>
                <h2> {props.name} </h2>
            </td>
        </a>
  )
}

export default Opening