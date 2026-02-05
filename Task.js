function createTaskManager() {
    let tasks = [

    ];

    let idCount = 1;

    function addTask(title) {
        const task = {
            id: idCount++,
            title,
            completed: false
        };

        tasks.push(task);
    }

    function completeTask(id) {
        tasks = tasks.map(
            task => task.id === id? {...task, completed: true } : task
        );
    }
    
    function getCompleteTask() {
        return tasks.filter(task => task.completed);
    }

    function deleteTask(id) {
        tasks = tasks.filter(
            task => task.id !== id
        )
    }


    function fetchTasks() {
        return new Promise(resolve => {
            setTimeout( () => {
                resolve([...tasks]);
            }, 1000)
        })
    }

    return {
        addTask,
        completeTask,
        fetchTasks,
        deleteTask,
        getCompleteTask
    };
}

const manager = createTaskManager();

manager.addTask("Wake-up");
manager.addTask("Do Breakfast");
manager.addTask("Do Lunch");
manager.addTask("Do Dinner");
manager.addTask("Sleep");

setTimeout(async () => {
    const tasks = await manager.fetchTasks();
    console.log(tasks);
}, 2000)

