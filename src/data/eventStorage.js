
import defaultEvents from './events'

export const getEvents = () => {
  try {
    const savedEvents = localStorage.getItem('campusEvents')

    if (!savedEvents) {
      return defaultEvents
    }

    const parsedEvents = JSON.parse(savedEvents)

    if (!Array.isArray(parsedEvents)) {
      return defaultEvents
    }

    return parsedEvents.map(event => {
      const updatedDefault = defaultEvents.find(
        item => String(item.id) === String(event.id)
      )

      return {
        ...event,
        image:
          event.image ||
          updatedDefault?.image ||
          ''
      }
    })

  } catch (error) {
    console.error('Error loading events:', error)
    return defaultEvents
  }
}

export const saveEvents = (events) => {
  try {
    localStorage.setItem(
      'campusEvents',
      JSON.stringify(events)
    )
  } catch (error) {
    console.error('Error saving events:', error)
  }
}
