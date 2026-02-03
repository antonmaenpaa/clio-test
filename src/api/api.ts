const makeRequest = async (url: string, options: RequestInit) => {
    const response = await fetch(url, options)
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }
    return response.json()
  }
  
  export const fetchData = async () => {
    const data = await makeRequest('https://swapi.dev/api/people', {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    })
  
    return data
  }
  