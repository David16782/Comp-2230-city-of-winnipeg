const dateInput = document.getElementById("dateInput")
const form = document.getElementById("form")
const button = document.getElementById("btn")
const message = document.getElementById("message")
const tableBody = document.getElementById("tableBody")

async function fetchLaneClosures(date) {
    const start = `${date}T00:00:00.000`
    const end = `${date}T23:59:59.999`

    // Was having issues with encoding the way the assignment said to
    // and in troubleshooting encoding pieces separately worked so this is what I ended up at
    const where = `date_closed_from <= '${end}' AND date_closed_to >= '${start}'`
    const apiUrl =
        "https://data.winnipeg.ca/resource/h367-iifg.json" +
        `?$select=primary_street,cross_street` +
        `&$where=${encodeURIComponent(where)}` +
        `&$order=${encodeURIComponent("primary_street ASC")}` +
        `&$limit=15`

    try {
        tableBody.innerHTML = ""
        const response = await fetch(apiUrl)

        if (!response.ok) {
            throw new Error("Request failed")
        }
        const data = await response.json()

        // Handles an empty response. (no lane closures)
        if (data.length === 0) {
            message.textContent = "No lane closures found."
            return
        }

        message.textContent = `Found ${data.length} lane closures.`

        console.log(data)

        data.forEach((closure) => {
            const row = document.createElement("tr")
            const cell = document.createElement("td")

            const primaryStreet = closure.primary_street
            const crossStreet = closure.cross_street || "Unknown Side street" // If cross_street is empty defaults to unknown

            cell.textContent = `Lane closure at ${primaryStreet} and ${crossStreet}`
            row.appendChild(cell)
            tableBody.appendChild(row)
        })

    } catch (error) {
        console.log("Error loading data")
    }
}

button.addEventListener("click", () => {
    event.preventDefault()

    const date = dateInput.value

    if (!date) {
        message.textContent = "Please select a date."
        return
    }
    fetchLaneClosures(date)
})