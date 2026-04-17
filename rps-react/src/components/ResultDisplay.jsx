import styles from './ResultDisplay.module.css'

function ResultDisplay({result}){
    const messages = {
        win: 'You Win!',
        lose: 'You Lose!',
        tie: 'Tie!'
    }

    if (!result) return null

    return(
        <section className = {styles.ResultDisplay}>
            <h2>
                {messages[result]}
            </h2>
        </section>
    )
}

export default ResultDisplay