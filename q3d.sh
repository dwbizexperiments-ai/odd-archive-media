#!/bin/bash
# queue a make3d job: waits until no other make3d is running (uses a lock)
exec flock /tmp/make3d.lock ~/tools/make3d.sh "$@"
