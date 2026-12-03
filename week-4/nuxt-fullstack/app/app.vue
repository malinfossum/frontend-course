<template>
  <div>
    <h1>Boklista</h1>
    <nav>
      <NuxtLink to="/" :prefetch="false">Forside</NuxtLink> |
      <NuxtLink to="/books" :prefetch="false">Bøker</NuxtLink> |
      <NuxtLink to="/books/summary" :prefetch="false">Statistikk</NuxtLink> |
      <NuxtLink to="/experiment" :prefetch="false">Eksperiment</NuxtLink>
    </nav>
    <main>
      <NuxtPage />
    </main>
  </div>
</template>