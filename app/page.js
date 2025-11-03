'use client'

import { useEffect } from 'react'
import * as CheerpX from '@leaningtech/cheerpx'

export default function Home() {
  useEffect(() => {
    async function initCheerpX() {
      try {
        console.log('Initializing CheerpX...')
        
        const cloudDevice = await CheerpX.CloudDevice.create(
          "wss://disks.webvm.io/debian_large_20230522_5044875331.ext2"
        )
        
        const idbDevice = await CheerpX.IDBDevice.create("block1")
        
        const overlayDevice = await CheerpX.OverlayDevice.create(
          cloudDevice,
          idbDevice
        )
        
        const cx = await CheerpX.Linux.create({
          mounts: [
            { type: "ext2", path: "/", dev: overlayDevice }
          ]
        })
        
        const consoleElement = document.getElementById("console")
        if (consoleElement) {
          cx.setConsole(consoleElement)
          
          await cx.run("/bin/bash", ["--login"], {
            env: [
              "HOME=/home/user",
              "USER=user",
              "SHELL=/bin/bash",
              "EDITOR=vim",
              "LANG=en_US.UTF-8",
              "LC_ALL=C",
            ],
            cwd: "/home/user",
            uid: 1000,
            gid: 1000,
          })
        }
        
        console.log('CheerpX initialized successfully')
      } catch (error) {
        console.error('CheerpX initialization error:', error)
      }
    }
    
    initCheerpX()
  }, [])

  return (
    <main style={{ height: '100vh', margin: 0, background: 'black' }}>
      <pre 
        id="console" 
        style={{ 
          height: '100%', 
          margin: 0,
          color: 'white',
          fontFamily: 'monospace'
        }}
      />
    </main>
  )
}