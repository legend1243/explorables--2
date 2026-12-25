//i hate js
const canvas_width = 560
const canvas_height = 210
const scale = window.devicePixelRatio || 1

const gate_demos = [
    { id: "not_function", type: "NOT", a: false },
    { id: "or_function", type: "OR", a: false, b: false },
    { id: "AND_function", type: "AND", a: false, b: false },
    { id: "nor_function", type: "NOR", a: false, b: false },
    { id: "NAND_function", type: "NAND", a: false, b: false },
    { id: "XOR_function", type: "XOR", a: false, b: false },
    { id: "XNOR_function", type: "XNOR", a: false, b: false }
]

function gate_calc(type, a, b) {
    switch (type) {
        case "NOT": return !a
        case "OR": return a || b
        case "AND": return a && b
        case "NOR": return !(a || b)
        case "NAND": return !(a && b)
        case "XOR": return a !== b
        case "XNOR": return a === b
    }

    return false
}

// Draw a wire
function draw_wire(ctx, x1, y1, x2, y2) {
    ctx.beginPath()
    ctx.moveTo(x1, y1)
    ctx.lineTo(x2, y2)
    ctx.stroke()
}

// Draw a input switch
function draw_switch(ctx, name, value, y) {
    ctx.fillStyle = "#243b55"
    ctx.font = "bold 16px Arial"
    ctx.textAlign = "left"
    ctx.fillText(name, 15, y + 5)

    //"#77b535" 
    ctx.fillStyle = value ? "#3478c9" : "#dce3ec"
    ctx.fillRect(40, y - 16, 55, 32)

    ctx.strokeStyle = "#243b55"
    ctx.lineWidth = 2
    ctx.strokeRect(40, y - 16, 55, 32)

    ctx.fillStyle = value ? "white" : "#243b55"
    ctx.font = "bold 16px Arial"
    ctx.textAlign = "center"
    ctx.textBaseline = "middle"

    // if(value){

    // }
    ctx.fillText(value ? "1" : "0", 67, y)

    ctx.textBaseline = "alphabetic"
}

// Draw a logic gate, the symbol
function gate_draw_shape(ctx, type) {
    ctx.strokeStyle = "#243b55"
    ctx.lineWidth = 4
    ctx.lineJoin = "round"
    ctx.lineCap = "round"

    ctx.beginPath()
    // if (type === "NOT") {
    //     ctx.moveTo(245, 55)
    //     ctx.lineTo(245, 145)
    //     ctx.lineTo(340, 100)
    //     ctx.closePath()
    //     ctx.stroke()

    //     ctx.beginPath()
    //     ctx.arc(350, 100, 10, 0, Math.PI * 2)
    //     ctx.stroke()
    // }
    switch (type) {
        case "NOT":
            ctx.moveTo(245, 55)
            ctx.lineTo(245, 145)
            ctx.lineTo(340, 100)
            ctx.closePath()
            ctx.stroke()

            ctx.beginPath()
            ctx.arc(350, 100, 10, 0, Math.PI * 2)
            ctx.stroke()
            break;
        case "AND":
            ctx.moveTo(245, 45)
            ctx.lineTo(290, 45)
            ctx.arc(290, 100, 55, -Math.PI / 2, Math.PI / 2)
            ctx.lineTo(245, 155)
            ctx.closePath()
            ctx.stroke()
            break;
        case "NAND":
            ctx.moveTo(245, 45)
            ctx.lineTo(290, 45)
            ctx.arc(290, 100, 55, -Math.PI / 2, Math.PI / 2)
            ctx.lineTo(245, 155)
            ctx.closePath()
            ctx.stroke()
            //little circle
            ctx.beginPath()
            ctx.arc(360, 100, 10, 0, Math.PI * 2)
            ctx.stroke()
            break;

        case "OR":
            ctx.moveTo(245, 45)
            ctx.bezierCurveTo(275, 45, 320, 65, 350, 100)
            ctx.bezierCurveTo(320, 135, 275, 155, 245, 155)
            ctx.bezierCurveTo(270, 115, 270, 85, 245, 45)
            ctx.stroke()
            break;

        case "NOR":
            ctx.moveTo(245, 45)
            ctx.bezierCurveTo(275, 45, 320, 65, 350, 100)
            ctx.bezierCurveTo(320, 135, 275, 155, 245, 155)
            ctx.bezierCurveTo(270, 115, 270, 85, 245, 45)
            ctx.stroke()

            ctx.beginPath()
            ctx.arc(360, 100, 10, 0, Math.PI * 2)
            ctx.stroke()
            break;

        case "XOR":
            ctx.moveTo(245, 45)
            ctx.bezierCurveTo(275, 45, 320, 65, 350, 100)
            ctx.bezierCurveTo(320, 135, 275, 155, 245, 155)
            ctx.bezierCurveTo(270, 115, 270, 85, 245, 45)
            ctx.stroke()

            ctx.beginPath()
            ctx.moveTo(225, 45)
            ctx.bezierCurveTo(250, 85, 250, 115, 225, 155)
            ctx.stroke()
            break;

        case "XNOR":
            ctx.moveTo(245, 45)
            ctx.bezierCurveTo(275, 45, 320, 65, 350, 100)
            ctx.bezierCurveTo(320, 135, 275, 155, 245, 155)
            ctx.bezierCurveTo(270, 115, 270, 85, 245, 45)
            ctx.stroke()

            ctx.beginPath()
            ctx.moveTo(225, 45)
            ctx.bezierCurveTo(250, 85, 250, 115, 225, 155)
            ctx.stroke()

            ctx.beginPath()
            ctx.arc(360, 100, 10, 0, Math.PI * 2)
            ctx.stroke()
            break;
        default:
            console.log("WELL DONE U CREATED AN ULTIMATE BUG");
            break;
    }

}

// Draw 1 complete demo
function gate_draw(canvas, demo) {
    const ctx = canvas.getContext("2d")
    const output = gate_calc(demo.type, demo.a, demo.b)

    ctx.clearRect(0, 0, canvas_width, canvas_height)

    // background
    ctx.fillStyle = "#ffffff"
    ctx.fillRect(0, 0, canvas_width, canvas_height)

    ctx.strokeStyle = "#243b55"
    ctx.lineWidth = 3

    const single_input = demo.type === "NOT"
    const input_a_y = single_input ? 100 : 70
    const input_b_y = 130

    // input A
    draw_switch(ctx, "A", demo.a, input_a_y)
    draw_wire(ctx, 95, input_a_y, 245, input_a_y)

    // input B
    if (demo.type !== "NOT") {
        draw_switch(ctx, "B", demo.b, input_b_y)
        draw_wire(ctx, 95, input_b_y, 245, input_b_y)
    }

    // gate symbol
    gate_draw_shape(ctx, demo.type)

    // Output wire
    let output_x = 350;
    if (
        demo.type === "NAND" ||
        demo.type === "NOR" ||
        demo.type === "XNOR") {
        output_x = 372;
    }
    if (demo.type === "NOT") {
        output_x = 360;
    }
    draw_wire(ctx, output_x, 100, 465, 100)

    // Output LED
    ctx.beginPath()
    ctx.arc(480, 100, 15, 0, Math.PI * 2)
    //"#b3b535" 
    ctx.fillStyle = output ? "#35b56a" : "#dce3ec"
    ctx.fill()
    ctx.strokeStyle = "#243b55"
    ctx.lineWidth = 2
    ctx.stroke()

    // output value
    ctx.fillStyle = "#243b55"
    ctx.font = "bold 20px Arial"
    ctx.textAlign = "center"
    ctx.fillText("Output: " + (output ? "1" : "0"), 480, 145)

    // Gate name
    ctx.font = "bold 18px Arial"
    ctx.fillText(demo.type, 295, 22)

    // interaction hint
    ctx.font = "12px Arial"
    ctx.fillStyle = "#667788"
    ctx.fillText("Click an input to toggle it", 280, 195)
}

// init all demos
function init_gate_demos() {
    for (const demo of gate_demos) {
        const canvas = document.getElementById(demo.id)

        if (!canvas) {
            console.log("Missing canvas:", demo.id)
            continue
        }
        else {
            console.log("HAHA: ", demo.type);
        }

        canvas.width = canvas_width * scale
        canvas.height = canvas_height * scale
        canvas.style.width = "100%"
        canvas.style.height = canvas_height + "px"

        const ctx = canvas.getContext("2d")
        ctx.setTransform(scale, 0, 0, scale, 0, 0)

        // Redraw after clicking
        canvas.addEventListener("click", function (event) {
            const rect = canvas.getBoundingClientRect()

            const x = (event.clientX - rect.left) *
                canvas_width / rect.width
            const y = (event.clientY - rect.top) *
                canvas_height / rect.height

            let input_a_y
            if (demo.type === "NOT") {
                input_a_y = 100
            } else {
                input_a_y = 70
                if (
                    x >= 40 && x <= 95 &&
                    y >= 114 && y <= 146
                ) {
                    demo.b = !demo.b
                }
            }

            if (x >= 40 && x <= 95 &&
                y >= input_a_y - 16 && y <= input_a_y + 16) {
                demo.a = !demo.a
            }

            gate_draw(canvas, demo)
        })

        gate_draw(canvas, demo)
    }
}

init_gate_demos()

const quiz_questions = [
    {
        question: "Which logic gate produces 1 only when BOTH inputs are 1?",
        options: ["OR", "AND", "NOR", "XOR"],
        answer: 1,
        explanation: "AND gate produces 1 only when both inputs are 1."
    },
    {
        question: "Which logic gate produces 1 when the two inputs are DIFFERENT?",
        options: ["XNOR", "NAND", "XOR", "OR"],
        answer: 2,
        explanation: "XOR gate produces 1 when exactly one input is 1."
    },
    {
        question: "Which logic gate produces 1 only when BOTH inputs are 0?",
        options: ["NOR", "NAND", "AND", "OR"],
        answer: 0,
        explanation: "NOR gate is the negation of OR. It produces 1 only when both inputs are 0."
    },
    {
        question: "Which logic gate is a universal logic gate?",
        options: ["XOR", "NAND", "AND", "OR"],
        answer: 1,
        explanation: "NAND gate is a universal gate because you can build any circuits or any logic gates using only 1 of them."
    },
    {
        question: "Which logic gate has only 1 input?",
        options: ["XNOR", "AND", "OR", "NOT"],
        answer: 3,//4 What was I thinking
        explanation: "NOT gate is a special logic gate with only 1 input. It negates(inverses) the value of the input."
    }
]

let quiz_current_question = 0
let quiz_score = 0
let isAns = false

function start_quiz() {
    quiz_current_question = 0
    quiz_score = 0
    isAns = false

    quiz_q_show()
}

function quiz_q_show() {
    const container = document.getElementById("quiz-1")


    // Show results
    if (quiz_current_question >= quiz_questions.length) {
        quiz_results()
        return
    }

    const question = quiz_questions[quiz_current_question]

    container.replaceChildren()

    // Q number
    const progress = document.createElement("p")
    progress.className = "quiz-progress"
    progress.textContent =
        `Question ${quiz_current_question + 1} of ${quiz_questions.length}`

    // Q text
    const heading = document.createElement("h3")
    heading.className = "quiz-question"
    heading.textContent = question.question

    //buttons
    const options_container = document.createElement("div")
    options_container.className = "quiz-options"

    question.options.forEach((option, index) => {
        const button = document.createElement("button")

        button.type = "button"
        button.className = "quiz-option"
        button.textContent = option

        button.addEventListener("click", function () {
            answer_quiz_question(index)
        })

        options_container.appendChild(button)
    })

    // Feedback
    const feedback = document.createElement("p")
    feedback.id = "quiz-feedback"
    feedback.className = "quiz-feedback"

    // Next
    const next_button = document.createElement("button")
    next_button.type = "button"
    next_button.className = "quiz-next"
    next_button.textContent = "Next question"
    next_button.hidden = true

    next_button.addEventListener("click", function () {
        quiz_current_question++
        quiz_q_show()
    })

    container.append(
        progress,
        heading,
        options_container,
        feedback,
        next_button
    )

    isAns = false
}

function answer_quiz_question(selected_index) {
    if (isAns) return

    isAns = true

    const question = quiz_questions[quiz_current_question]
    const buttons = document.querySelectorAll("#quiz-1 .quiz-option")
    const feedback = document.getElementById("quiz-feedback")
    const next_button = document.querySelector("#quiz-1 .quiz-next")

    let a = Math.floor(Math.random() * 10);
    let content;
    if (selected_index === question.answer) {
        quiz_score++

        if (a > 5) {
            content = "Correct! "
        } else {
            content = "You are absolutely correct!"
        }

        feedback.textContent = content + question.explanation
        feedback.classList.add("correct")
    } else {

        if (a > 5) {
            content = "Not quite! The correct answer is "
        } else {
            content = "Nu uh! The correct answer is "
        }
        feedback.textContent =
            content +
            question.options[question.answer] +
            ". " + question.explanation

        feedback.classList.add("incorrect")
    }

    // Highlight the correct ones
    buttons.forEach((button, index) => {
        button.disabled = true

        if (index === question.answer) {
            button.classList.add("quiz-correct")
        } else if (index === selected_index) {
            button.classList.add("quiz-wrong")
        }
    })

    // Change next button text
    if (quiz_current_question === quiz_questions.length - 1) {
        next_button.textContent = "See results"
    }

    next_button.hidden = false
}

function quiz_results() {
    const container = document.getElementById("quiz-1")

    container.replaceChildren()

    const heading = document.createElement("h3")
    heading.textContent = "Quiz completed!"

    const result = document.createElement("p")
    result.className = "quiz-result"
    result.textContent =
        `You scored ${quiz_score} out of ${quiz_questions.length}!`

    const message = document.createElement("p")

    switch (quiz_score) {
        case quiz_questions.length:
            message.textContent = "Perfect score! You are a genius when it comes to these gates!"
            break;
        case quiz_questions.length - 1:
            message.textContent = "Almost there! NEAR PERFECTO! Go, let's do this one more time."
            break;
        case quiz_questions.length - 2:
            message.textContent = "Almost there! Go, let's do this one more time."
            break;
        case quiz_questions.length - 3:
        case quiz_questions.length - 4:
            message.textContent = "Good attempt! Keep practising!"
            break;
        default:
            message.textContent = "Looks like you need a little more practice! I believe in you"
            break;
    }

    const retry_button = document.createElement("button")
    retry_button.type = "button"
    retry_button.className = "quiz-next"
    retry_button.textContent = "Try again"

    retry_button.addEventListener("click", start_quiz)

    container.append(heading, result, message, retry_button)
}

start_quiz()

//half adder
const h_adder_canvas = document.getElementById("1bit-half-adder-expected-results")
const h_adder_ctx = h_adder_canvas.getContext("2d")

let h_adder_a = 0
let h_adder_b = 0

function h_adder_draw() {

    const ctx = h_adder_ctx

    ctx.clearRect(0, 0, canvas_width, canvas_height)

    // Background
    ctx.fillStyle = "#ffffff"
    ctx.fillRect(0, 0, canvas_width, canvas_height)

    // input labels
    ctx.font = "bold 17px Segoe UI"
    ctx.fillStyle = "#243b55"
    ctx.fillText("INPUTS", 30, 35)

    // input switches
    function draw_input(label, value, x, y) {
        ctx.fillStyle = "#243b55"
        ctx.font = "bold 16px Segoe UI"
        ctx.fillText(label, x, y + 25)

        ctx.fillStyle = value ? "#dff5e5" : "#f0f0f0"
        ctx.strokeStyle = value ? "#18783a" : "#777777"
        ctx.lineWidth = 2
        ctx.beginPath()
        ctx.roundRect(x + 30, y, 55, 40, 8)
        ctx.fill()
        ctx.stroke()

        ctx.fillStyle = value ? "#18783a" : "#777777"
        ctx.font = "bold 19px Segoe UI"
        ctx.textAlign = "center"
        ctx.fillText(value, x + 57, y + 26)
        ctx.textAlign = "left"
    }

    draw_input("A", h_adder_a, 30, 55)
    draw_input("B", h_adder_b, 30, 115)

    // Calculate outputs
    const sum = h_adder_a ^ h_adder_b
    const carry = h_adder_a & h_adder_b

    // result
    ctx.fillStyle = "#243b55"
    ctx.font = "bold 17px Segoe UI"
    ctx.fillText("RESULT", 230, 35)

    ctx.fillStyle = "#eaf2fc"
    ctx.strokeStyle = "#3478c9"
    ctx.lineWidth = 2
    ctx.beginPath()
    ctx.roundRect(230, 50, 285, 125, 10)
    ctx.fill()
    ctx.stroke()

    ctx.fillStyle = "#243b55"
    ctx.font = "16px Segoe UI"
    ctx.fillText("Carry", 255, 88)
    ctx.fillText("Sum", 255, 133)

    ctx.font = "bold 24px Segoe UI"
    ctx.fillStyle = carry ? "#18783a" : "#777777"
    ctx.fillText(carry, 390, 90)

    ctx.fillStyle = sum ? "#18783a" : "#777777"
    ctx.fillText(sum, 390, 135)

    // 2-bit result stuff
    ctx.fillStyle = "#243b55"
    ctx.font = "bold 16px Segoe UI"
    ctx.fillText("Binary result:", 30, 200)

    ctx.font = "bold 22px Segoe UI"
    ctx.fillText(`${carry}${sum}`, 155, 202)

    ctx.font = "13px Segoe UI"
    ctx.fillStyle = "#667788"
    ctx.fillText("Click either input to toggle it.", 300, 205)
}

function h_adder_resize() {
    h_adder_canvas.width = canvas_width * scale
    h_adder_canvas.height = canvas_height * scale
    h_adder_canvas.style.width = "100%"
    h_adder_canvas.style.height = "230px"

    h_adder_ctx.setTransform(scale, 0, 0, scale, 0, 0)
    h_adder_draw()
}

if (h_adder_canvas && h_adder_ctx) {
    h_adder_canvas.addEventListener("click", function (event) {
        const rect = h_adder_canvas.getBoundingClientRect()
        const x = (event.clientX - rect.left) * canvas_width / rect.width
        const y = (event.clientY - rect.top) * canvas_height / rect.height

        // A switch
        if (x >= 55 && x <= 115 && y >= 55 && y <= 95) {
            h_adder_a ^= 1
        }

        // B switch
        if (x >= 55 && x <= 115 && y >= 115 && y <= 155) {
            h_adder_b ^= 1
        }

        h_adder_draw()
    })

    h_adder_resize()
}


// Half-adder gate choices

const h_adder_gates = ["AND", "OR", "NOT", "NOR", "NAND", "XOR", "XNOR"]

let h_adder_sum_gate = null
let h_adder_carry_gate = null

function gate_choices(container_class, output_name, correct_gate, on_select) {
    const container = document.querySelector(container_class)

    while (container.firstChild) {
        container.removeChild(container.firstChild)
    }
    //well, i have to create all of these because i didnt add it in html
    const heading = document.createElement("h3")
    heading.textContent = `Choose a gate for ${output_name}:`
    container.appendChild(heading)

    const feedback = document.createElement("p")
    feedback.className = "half-adder-feedback"
    container.appendChild(feedback)

    const options = document.createElement("div")
    options.className = "half-adder-options"
    container.appendChild(options)

    h_adder_gates.forEach(gate => {
        const button = document.createElement("button")
        button.type = "button"
        button.className = "half-adder-option"
        button.textContent = gate

        button.addEventListener("click", function () {
            options.querySelectorAll("button").forEach(b => {
                b.classList.remove("selected", "correct", "wrong")
            })

            button.classList.add("selected")

            if (gate === correct_gate) {
                button.classList.add("correct")
                feedback.textContent = "Correct! That's the right gate."
                feedback.className = "half-adder-feedback correct"
                on_select(gate)
                check_h_adder_complete()
            } else {
                button.classList.add("wrong")
                feedback.textContent = "Not quite. Try harder!"
                feedback.className = "half-adder-feedback incorrect"
                on_select(null)
                check_h_adder_complete()
            }
        })

        options.appendChild(button)
    })
}

function check_h_adder_complete() {
    const complete = document.getElementById(
        "Show-complete-half-adder-circuit"
    )


    //show when its fully completed
    if (
        h_adder_sum_gate === "XOR" &&
        h_adder_carry_gate === "AND"
    ) {
        complete.hidden = false
    } else {
        complete.hidden = true
    }
}


gate_choices(
    ".choose-logic-gate-1",
    "Sum",
    "XOR",
    gate => h_adder_sum_gate = gate
)

gate_choices(
    ".choose-logic-gate-2",
    "Carry",
    "AND",
    gate => h_adder_carry_gate = gate
)


// Yes buttons


document.getElementById("yes-genius")?.addEventListener("click", function () {
    let a = Math.floor(Math.random() * 3);
    const replies = [
        "YES, you are!",
        "Turing-the-Next!",
        "Next Nobel Prize winner!"
    ]
    //learnt a new thing, array better than switch
    let content = replies[Math.floor(Math.random() * replies.length)]
    const reply = document.createElement("span")
    reply.textContent = content
    reply.className = "button-reply"
    this.nextElementSibling?.remove()
    this.after(reply)
})

document.getElementById("yes-papa")?.addEventListener("click", function () {
    let a = Math.floor(Math.random() * 4);
    const replies = [
        "Don't worry, you got Papa EC!",
        "Papa EC to the rescue!",
        "Super EC will help you!",
        "EC the ultimate EC GOD, will help thee!"
    ]
    let content = replies[Math.floor(Math.random() * replies.length)]
    const reply = document.createElement("span")
    reply.textContent = content
    reply.className = "button-reply"
    //remove previous messages
    this.nextElementSibling?.remove()
    this.after(reply)
})


// 1-bit full adder


const f_adder_canvas = document.getElementById("full-adder-demo")
const f_adder_ctx = f_adder_canvas.getContext("2d")

let full_a = 0
let full_b = 0
let full_cin = 0

function draw_f_adder() {
    const ctx = f_adder_ctx
    ctx.clearRect(0, 0, canvas_width, 250)

    //the full adder implemented lol
    const sum = full_a ^ full_b ^ full_cin
    const cout = (full_a & full_b) | (full_a & full_cin) | (full_b & full_cin)

    //IO-text
    ctx.fillStyle = "#243b55"
    ctx.font = "bold 17px Segoe UI"
    ctx.fillText("INPUTS", 30, 30)
    ctx.fillText("OUTPUTS", 350, 30)

    //I dont really like functions inside functions
    function draw_switch(label, value, x, y) {
        ctx.fillStyle = "#243b55"
        ctx.font = "bold 16px Segoe UI"
        ctx.fillText(label, x, y + 25)

        ctx.fillStyle = value ? "#dff5e5" : "#f0f0f0"
        ctx.strokeStyle = value ? "#18783a" : "#777777"
        ctx.lineWidth = 2

        ctx.beginPath()
        ctx.roundRect(x + 45, y, 55, 40, 8)
        ctx.fill()
        ctx.stroke()

        ctx.fillStyle = value ? "#18783a" : "#777777"
        ctx.font = "bold 19px Segoe UI"
        ctx.textAlign = "center"
        ctx.fillText(value, x + 72, y + 26)
        ctx.textAlign = "left"
    }

    draw_switch("A", full_a, 30, 50)
    draw_switch("B", full_b, 30, 105)
    draw_switch("Cin", full_cin, 30, 160)

    // Output panel
    ctx.fillStyle = "#eaf2fc"
    ctx.strokeStyle = "#3478c9"
    ctx.lineWidth = 2
    ctx.beginPath()
    ctx.roundRect(350, 50, 170, 150, 10)
    ctx.fill()
    ctx.stroke()

    ctx.fillStyle = "#243b55"
    ctx.font = "16px Segoe UI"
    ctx.fillText("Carry out", 370, 90)
    ctx.fillText("Sum", 370, 145)

    ctx.font = "bold 25px Segoe UI"
    ctx.fillStyle = cout ? "#18783a" : "#777777"
    ctx.fillText(cout, 475, 92)

    ctx.fillStyle = sum ? "#18783a" : "#777777"
    ctx.fillText(sum, 475, 147)

    ctx.fillStyle = "#243b55"
    ctx.font = "bold 18px Segoe UI"
    ctx.fillText(`Result: ${cout}${sum}`, 30, 235)

    ctx.font = "13px Segoe UI"
    ctx.fillStyle = "#667788"
    ctx.fillText("Click an input to toggle it.", 350, 235)
}

function resize_f_adder() {
    f_adder_canvas.width = canvas_width * scale
    f_adder_canvas.height = 250 * scale
    f_adder_canvas.style.width = "100%"
    f_adder_canvas.style.height = "250px"

    f_adder_ctx.setTransform(scale, 0, 0, scale, 0, 0)
    draw_f_adder()
}

if (f_adder_canvas && f_adder_ctx) {
    f_adder_canvas.addEventListener("click", function (event) {
        const rect = f_adder_canvas.getBoundingClientRect()
        const x = (event.clientX - rect.left) * canvas_width / rect.width
        const y = (event.clientY - rect.top) * 250 / rect.height

        if (x >= 75 && x <= 145) {
            if (y >= 50 && y <= 90) full_a ^= 1
            else if (y >= 105 && y <= 145) full_b ^= 1
            else if (y >= 160 && y <= 200) full_cin ^= 1
        }

        draw_f_adder()
    })

    resize_f_adder()
}


// 4-bit multi-bit adder
//Madder yess!!! i hate this so much
const Madder_canvas = document.getElementById("multi-bit-adder-demo")
const Madder_ctx = Madder_canvas.getContext("2d")

const multi_circuit_canvas = document.getElementById("multi-bit-circuit")
const multi_circuit_ctx = multi_circuit_canvas.getContext("2d")

// Index 0 = least significant bit.
let a_multi = [0, 0, 0, 0]
let b_multi = [0, 0, 0, 0]
let multi_cin = 0

function calculate_Madder() {
    const sum_bits = []
    const carry_out_bits = []

    let carry = multi_cin

    for (let i = 0; i < 4; i++) {
        const a = a_multi[i]
        const b = b_multi[i]

        //remines me of smth
        const sum = a ^ b ^ carry
        const cout = (a & b) | (a & carry) | (b & carry)

        sum_bits.push(sum)
        carry_out_bits.push(cout)

        carry = cout
    }

    // const a_ten =
    //     a_multi[0] +
    //     a_multi[1] << 1 +
    //     a_multi[2] << 2 +
    //     a_multi[3] << 3

    // const b_ten =
    //     b_multi[0] +
    //     b_multi[1] << 2 +
    //     b_multi[2] << 4 +
    //     b_multi[3] << 8
    const a_ten =
        a_multi[0] +
        a_multi[1] * 2 +
        a_multi[2] * 4 +
        a_multi[3] * 8

    const b_ten =
        b_multi[0] +
        b_multi[1] * 2 +
        b_multi[2] * 4 +
        b_multi[3] * 8

    const binary_result =
        String(carry) + sum_bits.slice().reverse().join("")

    this_result = {
        sum_bits,
        carry_out_bits,
        final_carry: carry,
        a_ten,
        b_ten,
        result_decimal: a_ten + b_ten + multi_cin,
        binary_result
    }
    return this_result
}

// Draw input bit
function draw_more_bit(ctx, label, value, x, y) {
    ctx.font = "bold 14px Segoe UI"
    ctx.fillStyle = "#243b55"
    ctx.textAlign = "center"
    ctx.fillText(label, x + 25, y - 9)

    if (value) {
        ctx.fillStyle = "#dff5e5"
        ctx.strokeStyle = "#18783a"
    } else {
        ctx.fillStyle = "#f0f0f0"
        ctx.strokeStyle = "#777777"
    }

    ctx.lineWidth = 2

    ctx.beginPath()
    ctx.roundRect(x, y, 50, 42, 8)
    ctx.fill()
    ctx.stroke()

    if (value) {
        ctx.fillStyle = "#18783a"
    } else {
        ctx.fillStyle = "#777777"
    }

    ctx.font = "bold 21px Segoe UI"
    ctx.fillText(value, x + 25, y + 28)

    ctx.textAlign = "left"
}

// Draw calculator.
function draw_Madder() {
    if (!Madder_ctx) return

    const ctx = Madder_ctx
    const result = calculate_Madder()

    ctx.clearRect(0, 0, 900, 370)

    ctx.fillStyle = "#243b55"
    ctx.font = "bold 18px Segoe UI"
    ctx.fillText("Toggle the input bits:", 25, 30)

    const bit_x = [220, 310, 400, 490]

    ctx.font = "bold 17px Segoe UI"
    ctx.fillText("A:", 30, 115)
    ctx.fillText("B:", 30, 195)
    ctx.fillText("Cin:", 30, 280)

    // group inputs
    for (let i = 0; i < 4; i++) {
        const bit_index = 3 - i

        draw_more_bit(
            ctx, `A${bit_index}`,
            a_multi[bit_index],
            bit_x[i], 85
        )

        draw_more_bit(
            ctx, `B${bit_index}`,
            b_multi[bit_index],
            bit_x[i], 165
        )
    }

    // carry-in
    draw_more_bit(ctx, "Cin", multi_cin, 220, 255)

    // Making it human readable :3
    ctx.fillStyle = "#667788"
    ctx.font = "15px Segoe UI"
    ctx.fillText(`A = ${result.a_ten}`, 25, 325)
    ctx.fillText(`B = ${result.b_ten}`, 25, 350)

    // result
    ctx.fillStyle = "#eaf2fc"
    ctx.strokeStyle = "#3478c9"
    ctx.lineWidth = 2

    ctx.beginPath()
    ctx.roundRect(650, 65, 220, 225, 10)
    ctx.fill()
    ctx.stroke()

    ctx.fillStyle = "#243b55"
    ctx.font = "bold 17px Segoe UI"
    ctx.fillText("RESULT", 675, 95)

    ctx.font = "14px Segoe UI"
    ctx.fillText("Binary:", 675, 135)
    ctx.fillText("Decimal:", 675, 195)

    ctx.font = "bold 23px Segoe UI"
    ctx.fillStyle = "#18783a"
    ctx.fillText(result.binary_result, 675, 165)
    ctx.fillText(result.result_decimal, 675, 225)

    ctx.fillStyle = "#667788"
    ctx.font = "13px Segoe UI"
    ctx.fillText("A + B + Cin", 675, 260)

    draw_multi_circuit(result)
}


// circuit diagram chained tgt

function draw_multi_circuit(result) {
    if (!multi_circuit_ctx) return

    const ctx = multi_circuit_ctx

    ctx.clearRect(0, 0, 900, 300)

    const block_x = [115, 310, 505, 700]
    const block_y = 95
    const block_w = 110
    const block_h = 100

    ctx.font = "bold 14px Segoe UI"
    ctx.textAlign = "center"

    // carry-in
    ctx.fillStyle = "#243b55"
    ctx.fillText("Cin", 50, 130)

    ctx.fillStyle = "#18783a"
    ctx.font = "bold 17px Segoe UI"
    ctx.fillText(multi_cin, 50, 153)

    ctx.strokeStyle = "#3478c9"
    ctx.lineWidth = 2
    ctx.beginPath()
    ctx.moveTo(75, 145)
    ctx.lineTo(block_x[0], 145)
    ctx.stroke()

    // Four full-adder blocks looped
    for (let i = 0; i < 4; i++) {
        const x = block_x[i]
        const y = block_y

        // Input
        ctx.fillStyle = "#243b55"
        ctx.font = "bold 14px Segoe UI"

        ctx.fillText(`A${i}`, x + 30, 25)
        ctx.fillText(`B${i}`, x + 80, 25)

        // input values
        ctx.fillStyle = "#18783a"
        ctx.font = "bold 17px Segoe UI"

        ctx.fillText(a_multi[i], x + 30, 55)
        ctx.fillText(b_multi[i], x + 80, 55)

        //wires
        ctx.strokeStyle = "#3478c9"
        ctx.beginPath()
        ctx.moveTo(x + 30, 65)
        ctx.lineTo(x + 30, y)
        ctx.moveTo(x + 80, 65)
        ctx.lineTo(x + 80, y)
        ctx.stroke()

        // Full-adder
        ctx.fillStyle = "#eaf2fc"
        ctx.strokeStyle = "#3478c9"

        ctx.beginPath()
        ctx.roundRect(x, y, block_w, block_h, 5)
        ctx.fill()
        ctx.stroke()

        // Block labels
        ctx.fillStyle = "#243b55"
        ctx.font = "bold 14px Segoe UI"
        ctx.fillText(`Full Adder ${i}`, x + 55, y + 43)

        ctx.font = "13px Segoe UI"
        ctx.fillText(`C${i}`, x + 8, y + 55)
        ctx.fillText(`C${i + 1}`, x + 102, y + 55)
        ctx.fillText(`S${i}`, x + 55, y + 92)

        // carry-in value
        ctx.fillStyle = "#18783a"
        ctx.font = "bold 14px Segoe UI"
        ctx.fillText(
            i === 0 ? multi_cin : result.carry_out_bits[i - 1],
            x + 8, y + 75
        )

        // Sum output wire and value
        ctx.strokeStyle = "#3478c9"
        ctx.beginPath()
        ctx.moveTo(x + 55, y + block_h)
        ctx.lineTo(x + 55, 245)
        ctx.stroke()

        ctx.fillStyle = "#18783a"
        ctx.font = "bold 17px Segoe UI"
        ctx.fillText(result.sum_bits[i], x + 55, 270)

        // Connect to next block for the carry
        if (i < 3) {
            ctx.strokeStyle = "#3478c9"
            ctx.beginPath()
            ctx.moveTo(x + block_w, y + 50)
            ctx.lineTo(block_x[i + 1], y + 50)
            ctx.stroke()

            ctx.fillStyle = "#18783a"
            ctx.font = "bold 14px Segoe UI"
            ctx.fillText(
                result.carry_out_bits[i],
                x + block_w + 42,
                y + 40
            )
        }
    }

    // Outermost overflow bit
    const last_x = block_x[3]

    ctx.strokeStyle = "#3478c9"
    ctx.beginPath()
    ctx.moveTo(last_x + block_w, block_y + 50)
    ctx.lineTo(875, block_y + 50)
    ctx.lineTo(875, block_y + 75)
    ctx.stroke()

    ctx.fillStyle = "#243b55"
    ctx.font = "bold 14px Segoe UI"
    ctx.fillText("C4", 875, 90)

    ctx.fillStyle = "#18783a"
    ctx.font = "bold 17px Segoe UI"
    ctx.fillText(result.final_carry, 875, 115)

    ctx.textAlign = "left"
}

function resize_Madder() {


    if (Madder_canvas && Madder_ctx) {
        Madder_canvas.width = 900 * scale
        Madder_canvas.height = 370 * scale
        Madder_canvas.style.width = "100%"
        Madder_canvas.style.height = "auto"

        Madder_ctx.setTransform(scale, 0, 0, scale, 0, 0)
    }

    if (multi_circuit_canvas && multi_circuit_ctx) {
        multi_circuit_canvas.width = 900 * scale
        multi_circuit_canvas.height = 300 * scale
        multi_circuit_canvas.style.width = "100%"
        multi_circuit_canvas.style.height = "auto"

        multi_circuit_ctx.setTransform(scale, 0, 0, scale, 0, 0)
    }

    draw_Madder()
}

if (Madder_canvas && Madder_ctx) {
    Madder_canvas.addEventListener("click", function (event) {
        const rect = Madder_canvas.getBoundingClientRect()

        const x = (event.clientX - rect.left) * 900 / rect.width
        const y = (event.clientY - rect.top) * 370 / rect.height

        const bit_x = [220, 310, 400, 490]

        // A and B inputs
        for (let i = 0; i < 4; i++) {
            if (x >= bit_x[i] && x <= bit_x[i] + 50) {
                const bit_index = 3 - i

                if (y >= 85 && y <= 127) {
                    a_multi[bit_index] ^= 1
                } else if (y >= 165 && y <= 207) {
                    b_multi[bit_index] ^= 1
                }
            }
        }

        //carry-in
        if (x >= 220 && x <= 270 && y >= 255 && y <= 297) {
            multi_cin ^= 1
        }

        draw_Madder()
    })
}

if (Madder_canvas && multi_circuit_canvas) {
    resize_Madder()
}
