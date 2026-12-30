export function getLeaveData ( year: number): string {
    const nextYear = new Date().getFullYear() + 1;
    const monthRandomizer = Math.floor(Math.random() * 12) + 0;
    const dayRandomizer = Math.floor(Math.random() * 29) + 1;    
    const leaveDay = new Date(nextYear, monthRandomizer, dayRandomizer);

    while (leaveDay.getDay() === 0 || leaveDay.getDay() === 6){
        leaveDay.setDate(leaveDay.getDate() + 1);
    }

    const day = String(leaveDay.getDate()).padStart(2, '0');
    const month = String(leaveDay.getMonth() + 1).padStart(2, '0');
    
    return `${nextYear}-${day}-${month}`;
}