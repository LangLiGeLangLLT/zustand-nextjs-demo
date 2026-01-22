'use client'

import { Button } from '@/components/ui/button'
import {
  CounterStoreContext,
  useCounterStore,
} from '@/providers/counter-store-provider'
import React from 'react'

export default function Page() {
  const { count, incrementCount, decrementCount } = useCounterStore(
    (state) => state,
  )
  const counterStore = React.useContext(CounterStoreContext)!

  React.useEffect(() => {
    const unsubscribe = counterStore.subscribe(
      (state) => state.count,
      (newCount, oldCount) => {
        console.log(`Count changed from ${oldCount} to ${newCount}`)
      },
    )

    return () => {
      unsubscribe()
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <div>
      Count: {count}
      <hr />
      <Button onClick={incrementCount}>Increment Count</Button>
      <Button onClick={decrementCount}>Decrement Count</Button>
    </div>
  )
}
