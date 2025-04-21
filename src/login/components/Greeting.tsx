export function Greeting() {
    const currentHour = new Date().getHours();
    let greeting: string;

    if (currentHour < 12) {
        greeting = "%%Good morning!";
    } else if (currentHour < 18) {
        greeting = "%%Good afternoon!";
    } else {
        greeting = "%%Good evening!"
    }

    return (<span>{greeting}</span>);
}
