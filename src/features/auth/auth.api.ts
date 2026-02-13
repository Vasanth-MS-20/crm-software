
const baseUrl = "http://localhost:3001/users"
export const getUserByClerkId = async (clerkId: string) => {
    const controller = new AbortController()
    const res = await fetch(`${baseUrl}?clerkUserId=${clerkId}`, {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
        },
        credentials: 'include',
        signal: controller.signal,
    })

    if(!res.ok) { return Error('failed to fetch user') }

    return res.json()
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const createUserInDb = async (user: any) => {
    const controller = new AbortController()
    const res = await fetch('/users', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(user),
        credentials: 'include',
        signal: controller.signal,
    })
    
    if(!res.ok) { return Error('failed to create user') }
    
    return res.json()
}