import styles from './ScoreBoard.module.css'

function ScoreBoard({ scores = { win: 0, lose: 0, tie: 0 } }) {
  return (
    <section className={styles.scoreBoard}>
      <h3>Score</h3>
      <div className={styles.scoreContainer}>
        <div className={styles.scoreItem}>
          <span className={styles.scoreLabel}>Wins:</span>
          <span className={styles.scoreValue}>{scores.win}</span>
        </div>
        <div className={styles.scoreItem}>
          <span className={styles.scoreLabel}>Losses:</span>
          <span className={styles.scoreValue}>{scores.lose}</span>
        </div>
        <div className={styles.scoreItem}>
          <span className={styles.scoreLabel}>Ties:</span>
          <span className={styles.scoreValue}>{scores.tie}</span>
        </div>
      </div>
    </section>
  )
}

export default ScoreBoard