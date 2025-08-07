export type priority ='Low' | 'Medium' |'High';
export type category ='Frontend' | 'Backend'|'Design' |'Meeting';
export type status= 'Completed' | 'Incomplete';

export interface Task {
    id:string;
    taskName:string;
    priority:priority;
    category:category;
    dueDate:string;
    assignedUser:string;
    assignedOn:string;
    status:status;
}