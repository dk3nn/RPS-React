import styles from './ResetButton.module.css'

function ResetButton({onReset}) {
    return(
        <button className = {styles.resetButton} onClick= {onReset}>
            Reset Game
        </button>
    )
}

export default ResetButton