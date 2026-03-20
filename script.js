const dateInput = document.getElementById("dateInput")
const form = document.getElementById("form")
const button = document.getElementById("btn")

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
        `&$limit=10`

    try {
        const response = await fetch(apiUrl)

        if (!response.ok) {
            throw new Error("Request failed")
        }

        const data = await response.json()
        console.log(data)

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