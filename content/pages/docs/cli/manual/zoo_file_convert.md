---
title: "zoo file convert"
excerpt: "Convert a CAD file from one format to another."
layout: manual
---

Convert a CAD file from one format to another.

### Options

<dl class="flags">
   <dt><code>input</code></dt>
   <dd>The path to the input file to convert. If you pass `-` as the path, the file will be read from stdin</dd>

   <dt><code>output-dir</code></dt>
   <dd>The path to a directory to output the files</dd>

   <dt><code>-s/--src-format</code></dt>
   <dd>A valid source file format<br/>Possible values: <code>acis | catia | creo | fbx | gltf | inventor | nx | obj | parasolid | ply | sldprt | step | stl | rhino</code></dd>

   <dt><code>-t/--output-format</code></dt>
   <dd>A valid output file format<br/>Possible values: <code>fbx | glb | gltf | obj | ply | step | stl | rhino</code></dd>

   <dt><code>-f/--format</code></dt>
   <dd>Command output format<br/>Possible values: <code>json | yaml | table</code></dd>

   <dt><code>--deterministic</code></dt>
   <dd>If true, the output file should be deterministic, meaning any date or time information will be replaced with a fixed value. This is useful for when pushing to version control<br/>Default value: <code>false</code></dd>

   <dt><code>-d/--debug</code></dt>
   <dd>Print debug info<br/>Default value: <code>false</code></dd>

   <dt><code>--host</code></dt>
   <dd>Zoo API host to use for all commands (e.g., "api.zoo.dev" or "http://localhost:8888"). Overrides the configured default host</dd>

   <dt><code>-h/--help</code></dt>
   <dd>Print help (see a summary with '-h')</dd>
</dl>


### About

If the file being converted is larger than a certain size it will be
performed asynchronously, you can then check its status with the
`zoo api-call status <id_of_your_operation>` command. The status call will return
404 if the size is under 25MB, it will not be processed asynchronously.

```shell
# convert step to obj
zoo file convert --output-format=obj my-file.step output_dir
```

```shell
# convert obj to step
zoo file convert --output-format=step my-obj.obj .
```

```shell
# pass a file to convert from stdin
# when converting from stdin, the original file type is required
cat my-obj.obj | zoo file convert --output-format=step --src-format=obj - output_dir
```

### See also

* [zoo file](./zoo_file)