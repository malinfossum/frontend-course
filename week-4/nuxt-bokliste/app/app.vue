<template>
  <NuxtRouteAnnouncer />
  <h1>Boklista</h1>
  <nav aria-label="Sider">
    <NuxtLink to="/">Forside</NuxtLink>
    |
    <NuxtLink to="/books">Bøker</NuxtLink>
  </nav>
  <main>
    <NuxtPage />
  </main>
</template>
