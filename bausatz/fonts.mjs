// Only the three fonts of the kit count, never those of the machine: a "→" that one of them happens to have looks different on the machines of the final render, or is an empty box there.
// The canvas library reads this when it starts, so this file has to be imported before it.
process.env.DISABLE_SYSTEM_FONTS_LOAD ??= '1';
