export default function Clock({ color, time }) {
    return (
        <div>
            <h1 style={{ color: color }}>
                <p>Clock</p>
                <p>The current time is {time}.</p>
            </h1>
        </div>
    );
}